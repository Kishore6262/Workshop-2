// Gallery: one-by-one animated slideshow

(function () {
  const galleryMainImage = document.getElementById('galleryMainImage');
  const galleryThumbs = document.getElementById('galleryThumbs');
  const galleryPrevBtn = document.getElementById('galleryPrevBtn');
  const galleryNextBtn = document.getElementById('galleryNextBtn');
  const galleryPlayPause = document.getElementById('galleryPlayPause');
  const galleryPlayPauseIcon = document.getElementById('galleryPlayPauseIcon');

  if (!galleryMainImage || !galleryThumbs || !galleryPrevBtn || !galleryNextBtn) return;

  // Image list (use filenames in /d:/Workshop)
  // NOTE: filenames with spaces are included as-is.
  const images = [
    { src: 'img 1.webp', alt: 'Gallery image 1' },
    { src: 'img 2.jpg', alt: 'Gallery image 2' },
    { src: 'img 4.png', alt: 'Gallery image 3' },
    { src: 'img 5.avif', alt: 'Gallery image 4' },
    { src: 'img 6.jpg', alt: 'Gallery image 5' },
    { src: 'img 7.png', alt: 'Gallery image 6' },
    { src: 'img 9.png', alt: 'Gallery image 7' },
    { src: 'img 10.avif', alt: 'Gallery image 8' }
  ];

  let index = 0;
  let isPlaying = true;
  let timerId = null;
  const intervalMs = 3500;

  function setIconPlaying(playing) {
    if (!galleryPlayPauseIcon) return;
    galleryPlayPauseIcon.classList.remove('fa-pause', 'fa-play');
    galleryPlayPauseIcon.classList.add(playing ? 'fa-pause' : 'fa-play');
  }

  function renderThumbs() {
    galleryThumbs.innerHTML = '';
    images.forEach((img, i) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'thumb' + (i === index ? ' active' : '');
      btn.setAttribute('aria-label', `Show image ${i + 1}`);
      btn.dataset.index = String(i);

      const timg = document.createElement('img');
      timg.loading = 'lazy';
      timg.src = img.src;
      timg.alt = img.alt;

      btn.appendChild(timg);
      btn.addEventListener('click', () => {
        goTo(i, { userInteracted: true });
      });

      galleryThumbs.appendChild(btn);
    });
  }

  function animateSwap(newSrc, newAlt) {
    // Animate by toggling a quick CSS-free approach:
    // - apply fade+zoom via inline style
    // - swap source mid-animation
    galleryMainImage.style.transition = 'opacity 180ms ease, transform 420ms cubic-bezier(.2,.8,.2,1)';
    galleryMainImage.style.opacity = '0';
    galleryMainImage.style.transform = 'scale(0.98)';

    window.setTimeout(() => {
      galleryMainImage.src = newSrc;
      galleryMainImage.alt = newAlt;

      galleryMainImage.style.opacity = '1';
      galleryMainImage.style.transform = 'scale(1)';
    }, 180);
  }

  function goTo(nextIndex, opts = {}) {
    index = (nextIndex + images.length) % images.length;

    // Update active thumb
    const thumbButtons = galleryThumbs.querySelectorAll('.thumb');
    thumbButtons.forEach((b) => b.classList.toggle('active', Number(b.dataset.index) === index));

    const img = images[index];
    animateSwap(img.src, img.alt);

    // If user interacts, pause autoplay briefly (or keep paused)
    if (opts.userInteracted) {
      // keep state as-is; just pause if we are playing
      pause();
    }
  }

  function next() {
    goTo(index + 1);
  }

  function prev() {
    goTo(index - 1);
  }

  function play() {
    if (isPlaying) return;
    isPlaying = true;
    setIconPlaying(true);

    if (timerId) window.clearInterval(timerId);
    timerId = window.setInterval(() => next(), intervalMs);
  }

  function pause() {
    isPlaying = false;
    setIconPlaying(false);

    if (timerId) window.clearInterval(timerId);
    timerId = null;
  }

  // Nav buttons + keyboard
  galleryPrevBtn.addEventListener('click', () => {
    pause();
    prev();
  });

  galleryNextBtn.addEventListener('click', () => {
    pause();
    next();
  });

  if (galleryPlayPause) {
    galleryPlayPause.addEventListener('click', () => {
      if (isPlaying) pause();
      else play();
    });
  } else {
    // If no play/pause button, keep autoplay
    play();
  }

  // Main nav buttons (chevrons inside gallery-main)
  const galleryPrevChevron = document.querySelector('#gallery .gallery-prev');
  const galleryNextChevron = document.querySelector('#gallery .gallery-next');
  if (galleryPrevChevron) {
    galleryPrevChevron.addEventListener('click', () => {
      pause();
      prev();
    });
  }
  if (galleryNextChevron) {
    galleryNextChevron.addEventListener('click', () => {
      pause();
      next();
    });
  }

  document.addEventListener('keydown', (e) => {
    if (!document.getElementById('gallery')) return;
    if (e.key === 'ArrowLeft') {
      pause();
      prev();
    } else if (e.key === 'ArrowRight') {
      pause();
      next();
    }
  });

  // Init
  renderThumbs();
  galleryMainImage.src = images[index].src;
  galleryMainImage.alt = images[index].alt;

  // Start autoplay by default, but if play/pause exists, start as playing.
  if (galleryPlayPause) {
    setIconPlaying(true);
    play();
  }
})();

// Existing mobile menu & scroll reveal currently lives inline in index.html.
// This file only adds the gallery functionality.

