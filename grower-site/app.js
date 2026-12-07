const money = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0
});

function connectNumberAndRange(numberInput, rangeInput, formatter = (value) => value) {
  if (!numberInput || !rangeInput) return;

  const syncFromRange = () => {
    numberInput.value = formatter(rangeInput.value);
    updateCalculator();
  };

  const syncFromNumber = () => {
    rangeInput.value = numberInput.value;
    updateCalculator();
  };

  rangeInput.addEventListener("input", syncFromRange);
  numberInput.addEventListener("input", syncFromNumber);
}

function updateCalculator() {
  const acres = Number(document.getElementById("acres")?.value) || 0;
  const yieldValue = Number(document.getElementById("yield")?.value) || 0;
  const price = Number(document.getElementById("price")?.value) || 0;

  const yieldLift = acres * yieldValue * price * 0.285;
  const fruitQuality = acres * yieldValue * price * 0.057;
  const treeHealth = acres * 63;
  const annual = yieldLift + fruitQuality + treeHealth;

  document.getElementById("annual-result").textContent = money.format(annual);
  document.getElementById("yield-lift").textContent = money.format(yieldLift);
  document.getElementById("fruit-quality").textContent = money.format(fruitQuality);
  document.getElementById("tree-health").textContent = money.format(treeHealth);
}

function initCalculator() {
  connectNumberAndRange(document.getElementById("acres"), document.getElementById("acres-range"));
  connectNumberAndRange(document.getElementById("yield"), document.getElementById("yield-range"));
  connectNumberAndRange(document.getElementById("price"), document.getElementById("price-range"), (value) => Number(value).toFixed(2));

  const timeline = document.getElementById("timeline");
  const timelineRange = document.getElementById("timeline-range");
  timeline?.addEventListener("change", () => {
    timelineRange.value = timeline.value;
  });
  timelineRange?.addEventListener("input", () => {
    const value = Number(timelineRange.value);
    timeline.value = value <= 24 ? "24" : value >= 32 ? "36" : "28";
  });

  updateCalculator();
}

function initActions() {
  document.querySelectorAll(".print-btn").forEach((button) => {
    button.addEventListener("click", () => window.print());
  });

  const faqStatus = document.querySelector(".faq-status");
  document.querySelectorAll(".faq-controls button").forEach((button) => {
    button.addEventListener("click", () => {
      if (!faqStatus) return;
      faqStatus.textContent = button.dataset.answer || "";
      faqStatus.classList.add("is-visible");
    });
  });

  const form = document.querySelector(".packet-form");
  form?.addEventListener("submit", (event) => {
    event.preventDefault();
    const status = form.querySelector(".form-status");
    status.textContent = "Your grower packet request is ready for CRM handoff.";
  });
}

initCalculator();
initActions();
