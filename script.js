document.addEventListener('DOMContentLoaded', function () {

  // ===== 9.1: Typewriter Animation =====
  const typewriterEl = document.querySelector('.hero__typewriter-text');
  if (typewriterEl) {
    const phrases = ['Community Builder.'];
    let currentPhrase = 0;
    let currentChar = 0;
    let isDeleting = false;
    const typingSpeed = 100;
    const deletingSpeed = 50;
    const pauseAfterType = 1500;
    const pauseAfterDelete = 500;

    function typewrite() {
      const phrase = phrases[currentPhrase];

      if (!isDeleting) {
        // Typing
        currentChar++;
        typewriterEl.textContent = phrase.substring(0, currentChar);

        if (currentChar === phrase.length) {
          // Finished typing, pause then start deleting
          isDeleting = true;
          setTimeout(typewrite, pauseAfterType);
        } else {
          setTimeout(typewrite, typingSpeed);
        }
      } else {
        // Deleting
        currentChar--;
        typewriterEl.textContent = phrase.substring(0, currentChar);

        if (currentChar === 0) {
          // Finished deleting, pause then start typing next phrase
          isDeleting = false;
          currentPhrase = (currentPhrase + 1) % phrases.length;
          setTimeout(typewrite, pauseAfterDelete);
        } else {
          setTimeout(typewrite, deletingSpeed);
        }
      }
    }

    typewrite();
  }

  // ===== 9.2: Hamburger Menu Toggle =====
  const hamburger = document.querySelector('.navbar__hamburger');
  const navbar = document.querySelector('.navbar');
  const navLinks = document.querySelectorAll('.navbar__links a');

  if (hamburger && navbar) {
    hamburger.addEventListener('click', function () {
      navbar.classList.toggle('navbar--open');
      const expanded = hamburger.getAttribute('aria-expanded') === 'true';
      hamburger.setAttribute('aria-expanded', String(!expanded));
    });

    // Close menu when a nav link is clicked (mobile UX)
    navLinks.forEach(function (link) {
      link.addEventListener('click', function () {
        navbar.classList.remove('navbar--open');
        hamburger.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // ===== 9.3: Smooth Scroll for Navigation Links =====
  navLinks.forEach(function (link) {
    link.addEventListener('click', function (e) {
      const href = this.getAttribute('href');
      if (href && href.startsWith('#')) {
        const target = document.querySelector(href);
        if (target) {
          e.preventDefault();
          target.scrollIntoView({ behavior: 'smooth' });
        }
      }
    });
  });

  // ===== 9.4: Back-to-Top Button Visibility and Scroll =====
  const backToTop = document.getElementById('back-to-top');

  if (backToTop) {
    window.addEventListener('scroll', function () {
      if (window.scrollY > 300) {
        backToTop.classList.add('visible');
      } else {
        backToTop.classList.remove('visible');
      }
    }, { passive: true });

    backToTop.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // ===== 9.5: Contact Form Email Validation =====
  const contactForm = document.getElementById('contact-form');

  if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();

      const emailInput = contactForm.querySelector('input[name="email"]');
      if (!emailInput) return;

      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      const emailValue = emailInput.value.trim();

      // Remove existing error message if any
      const existingError = contactForm.querySelector('.email-error');
      if (existingError) {
        existingError.remove();
      }

      if (!emailRegex.test(emailValue)) {
        // Create and show inline error message below email input
        const errorSpan = document.createElement('span');
        errorSpan.className = 'email-error';
        errorSpan.textContent = 'Please enter a valid email address.';
        errorSpan.style.color = '#e53e3e';
        errorSpan.style.fontSize = '13px';
        errorSpan.style.display = 'block';
        errorSpan.style.marginTop = '4px';
        emailInput.parentNode.insertBefore(errorSpan, emailInput.nextSibling);
      }
    });
  }

  // ===== 9.6: Placeholder Image Error Handling =====
  function handleImageError(img) {
    img.style.display = 'none';
    const placeholder = document.createElement('div');
    placeholder.className = 'placeholder-image';
    placeholder.style.width = img.width ? img.width + 'px' : '100%';
    placeholder.style.height = img.height ? img.height + 'px' : '100%';
    placeholder.style.backgroundColor = '#D3D3D3';
    placeholder.style.borderRadius = '8px';
    img.parentNode.insertBefore(placeholder, img);
  }

  document.querySelectorAll('img').forEach(function (img) {
    img.addEventListener('error', function () {
      handleImageError(img);
    });

    // Handle images that already failed before the listener was attached
    if (img.complete && img.naturalWidth === 0 && img.src) {
      handleImageError(img);
    }
  });

});
