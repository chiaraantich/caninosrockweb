// ── FAQ accordion ──
const faqItems = document.querySelectorAll('.faq-item');

faqItems.forEach(item => {
  const btn = item.querySelector('.faq-question');

  btn.addEventListener('click', () => {
    const isOpen = item.classList.contains('open');

    // Cerrar todos
    faqItems.forEach(i => i.classList.remove('open'));

    // Abrir el clickeado si estaba cerrado
    if (!isOpen) {
      item.classList.add('open');
    }
  });
});