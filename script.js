document.getElementById('year').textContent=new Date().getFullYear();

// Fade sections in as they scroll into view
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('show');
      observer.unobserve(entry.target);
    }
  }), { threshold: 0.15 });
  document.querySelectorAll('section:not(.hero) h2, .lead, .cols>div, .card, .project, .steps li').forEach(el => {
    el.classList.add('reveal');
    observer.observe(el);
  });
}
