// Animasi hero saat pertama kali halaman dimuat
window.addEventListener("load", () => {
  const heroContent = document.querySelector(".hero-content");
  if (heroContent) {
    heroContent.style.opacity = "1";
    heroContent.style.transform = "translateY(0)";
  }
});


// Smooth scroll untuk link navbar
document.querySelectorAll('nav a').forEach(link => {
  link.addEventListener('click', e => {
    const href = link.getAttribute('href');
    if (href.startsWith('#')) {
      e.preventDefault();
      document.querySelector(href).scrollIntoView({
        behavior: 'smooth'
      });
    }
  });
});

// Efek fade-in saat elemen muncul di viewport
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('show');
    }
  });
});

document.querySelectorAll('.hero-text, .produk-card, .about-content, .about-img, .contact-form').forEach(el => {
  el.classList.add('hidden');
  observer.observe(el);
});

// Tombol animasi klik (efek lembut)
document.querySelectorAll('.btn').forEach(btn => {
  btn.addEventListener('mousedown', () => btn.classList.add('active'));
  btn.addEventListener('mouseup', () => btn.classList.remove('active'));
});
