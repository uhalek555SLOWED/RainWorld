
// RAINWORLD — GLOBAL CURRENCY SYSTEM
(() => {
  const currencySelect = document.getElementById("currencySelect");
  if (!currencySelect) return;

  // Курсы условные — перед запуском оплаты их нужно проверить.
  const rates = {
    RUB: 1,
    EUR: 0.010,
    USD: 0.011
  };

  const symbols = {
    RUB: "₽",
    EUR: "€",
    USD: "$"
  };

  function updatePrices() {
    const currency = currencySelect.value;
    const rate = rates[currency];

    document.querySelectorAll("[data-rub]").forEach(element => {
      const rubPrice = Number(element.dataset.rub);

      if (!Number.isFinite(rubPrice)) return;

      const converted = rubPrice * rate;

      element.textContent =
        `${new Intl.NumberFormat("ru-RU", {
          minimumFractionDigits: currency === "RUB" ? 0 : 2,
          maximumFractionDigits: 2
        }).format(converted)} ${symbols[currency]}`;
    });

    document.querySelectorAll("[data-currency-label]").forEach(element => {
      element.textContent = currency;
    });
  }

  currencySelect.addEventListener("change", updatePrices);
  updatePrices();
  
(() => {
  const currencySelect = document.getElementById("currencySelect");

  if (!currencySelect) return;

  // Условные курсы для отображения.
  const rates = {
    RUB: 1,
    EUR: 0.010,
    USD: 0.011
  };

  const symbols = {
    RUB: "₽",
    EUR: "€",
    USD: "$"
  };

  function updatePrices() {
    const currency = currencySelect.value;
    const rate = rates[currency];

    document.querySelectorAll("[data-rub]").forEach(element => {
      const price = Number(element.dataset.rub);

      if (!Number.isFinite(price)) return;

      element.textContent =
        new Intl.NumberFormat("ru-RU", {
          minimumFractionDigits: currency === "RUB" ? 0 : 2,
          maximumFractionDigits: 2
        }).format(price * rate) + " " + symbols[currency];
    });

    document.querySelectorAll(".product-price").forEach(element => {
      const price = Number(element.dataset.rub);

      if (!Number.isFinite(price)) return;

      element.textContent =
        new Intl.NumberFormat("ru-RU", {
          minimumFractionDigits: currency === "RUB" ? 0 : 2,
          maximumFractionDigits: 2
        }).format(price * rate) + " " + symbols[currency];
    });
  }

  currencySelect.addEventListener("change", updatePrices);
  updatePrices();
})();

})();
