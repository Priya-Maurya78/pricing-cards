const billingSwitch = document.getElementById("billing-switch");
const monthlyLabel = document.getElementById("monthly-label");
const yearlyLabel = document.getElementById("yearly-label");
const priceElements = document.querySelectorAll(".price");
const billingNotes = document.querySelectorAll(".billing-note");

// Update prices and labels when toggle switch changes
billingSwitch.addEventListener("change", () => {
  const isYearly = billingSwitch.checked;

  // Highlight active billing text
  monthlyLabel.classList.toggle("active-label", !isYearly);
  yearlyLabel.classList.toggle("active-label", isYearly);

  // Update each card's price smoothly
  priceElements.forEach((priceEl) => {
    priceEl.style.opacity = "0";
    setTimeout(() => {
      priceEl.textContent = isYearly
        ? priceEl.dataset.yearly
        : priceEl.dataset.monthly;
      priceEl.style.opacity = "1";
    }, 150);
  });

  // Update billing subtext
  billingNotes.forEach((note) => {
    note.textContent = isYearly
      ? "Billed annually (20% off)"
      : "Billed monthly";
  });
});
