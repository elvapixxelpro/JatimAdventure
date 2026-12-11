// JatimAdventure - Main JavaScript

document.addEventListener('DOMContentLoaded', function () {
  // 1. Floating Back-to-Top Button
  const backToTopBtn = document.getElementById('backToTop');
  if (backToTopBtn) {
    window.addEventListener('scroll', function () {
      if (window.scrollY > 300) {
        backToTopBtn.classList.add('show');
      } else {
        backToTopBtn.classList.remove('show');
      }
    });

    backToTopBtn.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // 2. Blog Search Bar Filtering (blog.html)
  const blogSearchInput = document.getElementById('blogSearchInput');
  const blogCards = document.querySelectorAll('.blog-card-item');
  const noBlogResults = document.getElementById('noBlogResults');

  if (blogSearchInput && blogCards.length > 0) {
    blogSearchInput.addEventListener('input', function () {
      const query = this.value.trim().toLowerCase();
      let visibleCount = 0;

      blogCards.forEach(function (card) {
        const title = (card.getAttribute('data-title') || '').toLowerCase();
        const excerpt = (card.getAttribute('data-excerpt') || '').toLowerCase();
        if (title.includes(query) || excerpt.includes(query)) {
          card.style.display = '';
          visibleCount++;
        } else {
          card.style.display = 'none';
        }
      });

      if (noBlogResults) {
        noBlogResults.style.display = visibleCount === 0 ? 'block' : 'none';
      }
    });
  }

  // 3. Galeri Search Bar Filtering (galeri.html)
  const galeriSearchInput = document.getElementById('galeriSearchInput');
  const galeriCards = document.querySelectorAll('.galeri-card-item');
  const noGaleriResults = document.getElementById('noGaleriResults');

  if (galeriSearchInput && galeriCards.length > 0) {
    galeriSearchInput.addEventListener('input', function () {
      const query = this.value.trim().toLowerCase();
      let visibleCount = 0;

      galeriCards.forEach(function (card) {
        const title = (card.getAttribute('data-title') || '').toLowerCase();
        const location = (card.getAttribute('data-location') || '').toLowerCase();
        if (title.includes(query) || location.includes(query)) {
          card.style.display = '';
          visibleCount++;
        } else {
          card.style.display = 'none';
        }
      });

      if (noGaleriResults) {
        noGaleriResults.style.display = visibleCount === 0 ? 'block' : 'none';
      }
    });
  }
});
