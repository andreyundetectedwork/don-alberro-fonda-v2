document.addEventListener('DOMContentLoaded', () => {
  // --- Mobile Drawer Toggle ---
  const menuToggle = document.getElementById('menuToggle');
  const drawerClose = document.getElementById('drawerClose');
  const mobileNav = document.getElementById('mobileNav');
  const mobileLinks = document.querySelectorAll('.mobile-link');

  function openDrawer() {
    mobileNav.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeDrawer() {
    mobileNav.classList.remove('active');
    document.body.style.overflow = '';
  }

  if (menuToggle) menuToggle.addEventListener('click', openDrawer);
  if (drawerClose) drawerClose.addEventListener('click', closeDrawer);

  mobileLinks.forEach(link => {
    link.addEventListener('click', closeDrawer);
  });

  // --- Reviews Slider Buttons ---
  const reviewsWrapper = document.getElementById('reviewsWrapper');
  const prevReview = document.getElementById('prevReview');
  const nextReview = document.getElementById('nextReview');

  if (reviewsWrapper && prevReview && nextReview) {
    const scrollAmount = 340;

    nextReview.addEventListener('click', () => {
      reviewsWrapper.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    });

    prevReview.addEventListener('click', () => {
      reviewsWrapper.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
    });
  }

  // --- Header Scroll Effect ---
  const header = document.getElementById('header');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      header.style.backgroundColor = 'rgba(12, 10, 8, 0.95)';
      header.style.boxShadow = '0 4px 20px rgba(0,0,0,0.5)';
    } else {
      header.style.backgroundColor = 'rgba(18, 16, 14, 0.85)';
      header.style.boxShadow = 'none';
    }
  });
});