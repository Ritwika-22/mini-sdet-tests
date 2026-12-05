import csv
import io
import os
import sqlite3
from datetime import datetime

from flask import Flask, Response, flash, redirect, render_template, request, session, url_for


app = Flask(__name__)
app.config["SECRET_KEY"] = "change-this-secret-key"
app.config["ADMIN_PASSWORD"] = os.environ.get("ADMIN_PASSWORD", "admin123")
DATABASE = os.path.join(app.root_path, "registrations.db")
CSV_FILE = os.path.join(app.root_path, "registrations.csv")
CSV_HEADERS = [
    "Registration ID", "Full Name", "Date of Birth", "Selected Subject",
    "Gender", "Email", "Phone Number", "Additional Information", "Registration Date",
]


def get_db():
    connection = sqlite3.connect(DATABASE)
    connection.row_factory = sqlite3.Row
    return connection


def init_db():
    with get_db() as db:
        db.execute("""
            CREATE TABLE IF NOT EXISTS registrations (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                full_name TEXT NOT NULL,
                birth_day TEXT NOT NULL,
                birth_month TEXT NOT NULL,
                birth_year TEXT NOT NULL,
                date_of_birth TEXT,
                choice TEXT NOT NULL,
                gender TEXT NOT NULL,
                email TEXT NOT NULL,
                phone TEXT NOT NULL,
                additional_info TEXT,
                created_at TEXT NOT NULL
            )
        """)
        columns = {row["name"] for row in db.execute("PRAGMA table_info(registrations)")}
        if "date_of_birth" not in columns:
            db.execute("ALTER TABLE registrations ADD COLUMN date_of_birth TEXT")
            db.execute("""UPDATE registrations
                SET date_of_birth = birth_day || ' ' || birth_month || ' ' || birth_year
                WHERE date_of_birth IS NULL""")


def registration_csv_row(registration):
    """Return one Excel-friendly CSV row from a database registration."""
    date_of_birth = registration["date_of_birth"] or (
        f"{registration['birth_day']} {registration['birth_month']} {registration['birth_year']}"
    )
    return [registration["id"], registration["full_name"], date_of_birth, registration["choice"],
            registration["gender"], registration["email"], registration["phone"],
            registration["additional_info"], registration["created_at"]]


def create_csv_if_needed():
    """Create project-root CSV once and seed it from existing SQLite records."""
    if os.path.exists(CSV_FILE):
        return
    with get_db() as db:
        registrations = db.execute("SELECT * FROM registrations ORDER BY id").fetchall()
    with open(CSV_FILE, "w", newline="", encoding="utf-8-sig") as csv_file:
        writer = csv.writer(csv_file)
        writer.writerow(CSV_HEADERS)
        writer.writerows(registration_csv_row(row) for row in registrations)


def append_to_csv(registration_id):
    """Append one newly committed SQLite registration to the project CSV."""
    create_csv_if_needed()
    with get_db() as db:
        registration = db.execute("SELECT * FROM registrations WHERE id = ?", (registration_id,)).fetchone()
    with open(CSV_FILE, "a", newline="", encoding="utf-8-sig") as csv_file:
        csv.writer(csv_file).writerow(registration_csv_row(registration))


@app.route("/", methods=["GET", "POST"])
def register():
    if request.method == "POST":
        fields = ["full_name", "birth_day", "birth_month", "birth_year", "choice", "gender", "email", "phone"]
        data = {field: request.form.get(field, "").strip() for field in fields}
        data["additional_info"] = request.form.get("additional_info", "").strip()
        data["date_of_birth"] = f"{data['birth_day']} {data['birth_month']} {data['birth_year']}"

        if not all(data[field] for field in fields):
            flash("Please complete all required fields.", "error")
            return render_template("register.html", form_data=data)

        with get_db() as db:
            cursor = db.execute(
                """INSERT INTO registrations
                (full_name, birth_day, birth_month, birth_year, date_of_birth, choice, gender, email, phone, additional_info, created_at)
                VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)""",
                (data["full_name"], data["birth_day"], data["birth_month"], data["birth_year"],
                 data["date_of_birth"], data["choice"], data["gender"], data["email"], data["phone"], data["additional_info"],
                 datetime.now().strftime("%Y-%m-%d %H:%M:%S")),
            )
            registration_id = cursor.lastrowid
        append_to_csv(registration_id)
        flash("Registration submitted successfully. Thank you!", "success")
        return redirect(url_for("register") + "#register")

    return render_template("register.html", form_data={})


@app.route("/admin")
def admin():
    if not session.get("admin_logged_in"):
        return redirect(url_for("admin_login"))
    search = request.args.get("search", "").strip()
    with get_db() as db:
        if search:
            registrations = db.execute(
                "SELECT * FROM registrations WHERE full_name LIKE ? ORDER BY id DESC", (f"%{search}%",)
            ).fetchall()
        else:
            registrations = db.execute("SELECT * FROM registrations ORDER BY id DESC").fetchall()
        total = db.execute("SELECT COUNT(*) FROM registrations").fetchone()[0]
    return render_template("admin.html", registrations=registrations, total=total, search=search)


@app.route("/admin/login", methods=["GET", "POST"])
def admin_login():
    if request.method == "POST":
        if request.form.get("password") == app.config["ADMIN_PASSWORD"]:
            session["admin_logged_in"] = True
            return redirect(url_for("admin"))
        flash("The password is not correct. Please try again.", "error")
    return render_template("admin_login.html")


@app.route("/admin/logout")
def admin_logout():
    session.pop("admin_logged_in", None)
    return redirect(url_for("admin_login"))


@app.route("/participants")
def participants():
    search = request.args.get("search", "").strip()
    subject = request.args.get("subject", "").strip()
    query = "SELECT * FROM registrations WHERE 1 = 1"
    values = []
    if search:
        query += " AND full_name LIKE ?"
        values.append(f"%{search}%")
    if subject:
        query += " AND choice = ?"
        values.append(subject)
    query += " ORDER BY id DESC"

    with get_db() as db:
        registrations = db.execute(query, values).fetchall()
        total = db.execute("SELECT COUNT(*) FROM registrations").fetchone()[0]
    return render_template(
        "participants.html", registrations=registrations, total=total, search=search, subject=subject
    )


@app.route("/participants/<int:registration_id>")
def participant_detail(registration_id):
    with get_db() as db:
        registration = db.execute(
            "SELECT * FROM registrations WHERE id = ?", (registration_id,)
        ).fetchone()
    if registration is None:
        return "Participant not found.", 404
    return render_template("participant_detail.html", registration=registration)


@app.route("/download-csv")
def download_csv():
    if not session.get("admin_logged_in"):
        return redirect(url_for("admin_login"))
    with get_db() as db:
        registrations = db.execute("SELECT * FROM registrations ORDER BY id DESC").fetchall()

    output = io.StringIO()
    writer = csv.writer(output)
    writer.writerow(["Registration ID", "Full Name", "Date of Birth", "Selected Choice", "Gender", "Email", "Phone Number", "Additional Information", "Registration Date"])
    for row in registrations:
        writer.writerow([row["id"], row["full_name"], row["date_of_birth"], row["choice"], row["gender"], row["email"], row["phone"], row["additional_info"], row["created_at"]])

    return Response(
        output.getvalue(),
        mimetype="text/csv",
        headers={"Content-Disposition": "attachment; filename=registrations.csv"},
    )


init_db()
create_csv_if_needed()


if __name__ == "__main__":
    app.run(debug=True)
