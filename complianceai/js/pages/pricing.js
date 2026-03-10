document.addEventListener('DOMContentLoaded', () => {
  const toggle = document.querySelector('[data-billing-toggle]');
  if (!toggle) return;

  const buttons = toggle.querySelectorAll('[data-billing]');
  const priceNodes = document.querySelectorAll('[data-price-monthly]');

  const setBilling = (mode) => {
    buttons.forEach((btn) => btn.classList.toggle('is-active', btn.dataset.billing === mode));
    priceNodes.forEach((node) => {
      const amount = mode === 'annual' ? node.dataset.priceAnnual : node.dataset.priceMonthly;
      node.textContent = `$${amount}`;
    });
  };

  buttons.forEach((btn) => {
    btn.addEventListener('click', () => setBilling(btn.dataset.billing));
  });
});
