const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
});

navLinks.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

// Preselect a service when a customer clicks an enquiry link on a service card.
document.querySelectorAll("[data-service]").forEach(link => {
  link.addEventListener("click", () => {
    const serviceSelect = document.querySelector('select[name="service"]');
    const requested = link.dataset.service;
    const matchingOption = [...serviceSelect.options].find(option => option.text === requested);
    if (matchingOption) serviceSelect.value = matchingOption.value;
  });
});

document.getElementById("quoteForm").addEventListener("submit", event => {
  event.preventDefault();
  const form = event.currentTarget;
  if (!form.reportValidity()) return;

  const data = new FormData(form);
  const fields = [
    "Hello End to End Moving Solutions, I would like to request a moving quote.",
    "",
    `Name: ${data.get("name")}`,
    `Phone: ${data.get("phone")}`,
    `Service: ${data.get("service")}`,
    `Moving from: ${data.get("from") || "Not specified"}`,
    `Moving to: ${data.get("to") || "Not specified"}`,
    `Preferred date: ${data.get("date") || "Not specified"}`,
    `Property type: ${data.get("property") || "Not specified"}`,
    `Additional details: ${data.get("details") || "None"}`,
    "",
    "Please contact me to discuss availability and a quotation."
  ];

  const message = encodeURIComponent(fields.join("\n"));
  const whatsappUrl = `https://wa.me/254705416934?text=${message}`;
  document.getElementById("formStatus").textContent = "Your WhatsApp enquiry is ready. Review it in WhatsApp and press Send.";
  window.open(whatsappUrl, "_blank", "noopener,noreferrer");
});

document.getElementById("year").textContent = new Date().getFullYear();
