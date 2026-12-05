document.addEventListener("DOMContentLoaded", () => {
  const menuButton = document.querySelector(".menu-toggle");
  const navigation = document.querySelector(".site-header nav");
  if (menuButton && navigation) {
    menuButton.addEventListener("click", () => navigation.classList.toggle("open"));
  }

  if (navigation && !navigation.querySelector('[href="/participants"]')) {
    const participantsLink = document.createElement("a");
    participantsLink.href = "/participants";
    participantsLink.textContent = "Registered Participants";
    navigation.insertBefore(participantsLink, navigation.querySelector(".nav-admin"));
  }

  const data = {
    birth_day: Array.from({ length: 31 }, (_, i) => i + 1),
    birth_month: ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"],
    birth_year: Array.from({ length: 100 }, (_, i) => new Date().getFullYear() - i)
  };
  Object.entries(data).forEach(([name, items]) => {
    const select = document.querySelector(`[name="${name}"]`);
    const selected = select.dataset.selected;
    items.forEach(item => {
      const option = new Option(item, item, false, String(item) === selected);
      select.add(option);
    });
  });

  const subjectSelect = document.querySelector('[name="choice"]');
  if (subjectSelect) {
    subjectSelect.innerHTML = '<option value="">Select a subject</option><option>Physics</option><option>Chemistry</option><option>Mathematics</option><option>Biology</option>';
  }
});
