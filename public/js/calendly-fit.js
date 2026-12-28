// Sizes the Calendly calendar on /book to the height Calendly reports, so it fits any screen without a scroll box inside it.
addEventListener('message', e => {
  if (e.origin !== 'https://calendly.com' || !e.data || e.data.event !== 'calendly.page_height') return;
  const h = parseInt(e.data.payload && e.data.payload.height, 10);
  const box = document.querySelector('.calbox .calendly-inline-widget');
  if (box && h > 300 && h < 3000) { box.style.height = h + 'px'; if (window.ScrollTrigger) ScrollTrigger.refresh(); }
});
