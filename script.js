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

// Dark mode, remembered on this device when storage is available
const themeButton = document.querySelector('.theme');
function setTheme(dark) {
  document.body.classList.toggle('dark', dark);
  themeButton.textContent = dark ? '☀' : '☾';
}
try { setTheme(localStorage.getItem('theme') === 'dark'); } catch (e) {}
themeButton.addEventListener('click', () => {
  const dark = !document.body.classList.contains('dark');
  setTheme(dark);
  try { localStorage.setItem('theme', dark ? 'dark' : 'light'); } catch (e) {}
});

// Typing effect
if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const words = ['Problem solver', 'Python & C learner', 'Cyber security enthusiast'];
  const typed = document.getElementById('typed');
  let word = 0, length = 0, step = 1;
  (function type() {
    length += step;
    typed.textContent = words[word].slice(0, length);
    let wait = step > 0 ? 90 : 45;
    if (length === words[word].length) { step = -1; wait = 1500; }
    else if (length === 0) { step = 1; word = (word + 1) % words.length; }
    setTimeout(type, wait);
  })();
}
