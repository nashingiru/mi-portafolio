const reveals = document.querySelectorAll('.reveal');
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry, i) => {
        if (entry.isIntersecting) {
          setTimeout(() => entry.target.classList.add('visible'), i * 80);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });
    reveals.forEach(el => observer.observe(el));

    // Lightbox — solo abre si el archivo existe
    function openLightbox(src) {
      const img = new Image();
      img.onload = function() {
        document.getElementById('lightbox-img').src = src;
        document.getElementById('lightbox').classList.add('open');
      };
      img.src = src; // si no carga no abre el lightbox
    }
    function closeLightbox() {
      document.getElementById('lightbox').classList.remove('open');
    }
    document.addEventListener('keydown', e => { if (e.key === 'Escape') closeLightbox(); });