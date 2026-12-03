const filters = document.querySelectorAll('[data-filter]');
const projects = document.querySelectorAll('.project');
const status = document.getElementById('filter-status');
filters.forEach(button => button.addEventListener('click', () => {
  const category = button.dataset.filter;
  filters.forEach(filter => {
    const selected = filter === button;
    filter.classList.toggle('active', selected);
    filter.setAttribute('aria-pressed', String(selected));
  });
  let count = 0;
  projects.forEach(project => {
    project.hidden = category !== 'all' && project.dataset.category !== category;
    if (!project.hidden) count++;
  });
  status.textContent = `Showing ${count} projects${category === 'all' ? '.' : ': ' + button.textContent.toLowerCase() + '.'}`;
}));
document.getElementById('year').textContent = new Date().getFullYear();
if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('entered');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll('.section-head h2, .section-head p, .finder, .project-visual, .project-name, .project-lead, .project-links, .about h2, .about-copy > p, .about-facts, .contact h2').forEach(element => observer.observe(element));
}
