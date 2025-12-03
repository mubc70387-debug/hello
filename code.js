// ========== Navbar Toggle ==========
const navToggle = document.querySelector('.nav-toggle');
const navLinks = document.querySelector('.nav-links');

if (navToggle && navLinks) {
  navToggle.addEventListener('click', () => {
    navLinks.classList.toggle('open'); // toggle menu
    navToggle.classList.toggle('active'); // change icon style if needed
  });
}

// ========== Smooth Scroll for Hero Buttons ==========
document.querySelectorAll('.hero-actions a').forEach(btn => {
  btn.addEventListener('click', e => {
    const href = btn.getAttribute('href');
    if (href.startsWith('#')) { // only smooth scroll for internal anchors
      e.preventDefault();
      document.querySelector(href).scrollIntoView({ behavior: 'smooth' });
    }
  });
});

// ========== Card Hover Effect ==========
document.querySelectorAll('.card').forEach(card => {
  card.addEventListener('mouseenter', () => card.classList.add('active'));
  card.addEventListener('mouseleave', () => card.classList.remove('active'));
});

// ========== Footer Social Links (Optional Highlight) ==========
document.querySelectorAll('.footer-social a').forEach(link => {
  link.addEventListener('mouseenter', () => link.classList.add('hovered'));
  link.addEventListener('mouseleave', () => link.classList.remove('hovered'));
});







// ========== Navbar Toggle ==========
const navToggle = document.querySelector('.nav-toggle');
const navLinks = document.querySelector('.nav-links');

if (navToggle && navLinks) {
  navToggle.addEventListener('click', () => {
    navLinks.classList.toggle('open'); // show/hide menu
    navToggle.classList.toggle('active'); // optional icon style
  });
}

// ========== Card Hover Effect ==========
document.querySelectorAll('.card').forEach(card => {
  card.addEventListener('mouseenter', () => card.classList.add('active'));
  card.addEventListener('mouseleave', () => card.classList.remove('active'));
});

// ========== FAQ Toggle ==========
document.querySelectorAll('.faq-question').forEach(question => {
  question.addEventListener('click', () => {
    const answer = question.nextElementSibling;
    answer.classList.toggle('open');

    // Optional: close other answers when one opens
    document.querySelectorAll('.faq-answer').forEach(ans => {
      if (ans !== answer) ans.classList.remove('open');
    });
  });
});





// ========== Navbar Toggle ==========
const navToggle = document.querySelector('.nav-toggle');
const navLinks = document.querySelector('.nav-links');

if (navToggle && navLinks) {
  navToggle.addEventListener('click', () => {
    navLinks.classList.toggle('open'); // show/hide menu
    navToggle.classList.toggle('active'); // optional icon style
  });
}

// ========== Team Card Interaction ==========
document.querySelectorAll('.team-card').forEach(card => {
  // Hover effect
  card.addEventListener('mouseenter', () => card.classList.add('active'));
  card.addEventListener('mouseleave', () => card.classList.remove('active'));

  // Click → flip or expand details
  card.addEventListener('click', () => {
    card.classList.toggle('flipped');
  });
});

// ========== Footer Social Hover ==========
document.querySelectorAll('.footer-social a').forEach(link => {
  link.addEventListener('mouseenter', () => link.classList.add('hovered'));
  link.addEventListener('mouseleave', () => link.classList.remove('hovered'));
});






// ========== Navbar Toggle ==========
const navToggle = document.querySelector('.nav-toggle');
const navLinks = document.querySelector('.nav-links');

if (navToggle && navLinks) {
  navToggle.addEventListener('click', () => {
    navLinks.classList.toggle('open'); // show/hide menu
    navToggle.classList.toggle('active'); // optional icon style
  });
}

// ========== Gallery Lightbox ==========
const galleryItems = document.querySelectorAll('.gallery-item img');
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const closeBtn = document.querySelector('#lightbox .close');

galleryItems.forEach(img => {
  img.addEventListener('click', () => {
    lightbox.classList.add('open');
    lightboxImg.src = img.src;
  });
});

if (closeBtn) {
  closeBtn.addEventListener('click', () => {
    lightbox.classList.remove('open');
  });
}

// Optional: close lightbox when clicking outside image
lightbox.addEventListener('click', e => {
  if (e.target === lightbox) {
    lightbox.classList.remove('open');
  }
});

// ========== Footer Social Hover ==========
document.querySelectorAll('.footer-social a').forEach(link => {
  link.addEventListener('mouseenter', () => link.classList.add('hovered'));
  link.addEventListener('mouseleave', () => link.classList.remove('hovered'));
});





// ========== Navbar Toggle ==========
const navToggle = document.querySelector('.nav-toggle');
const navLinks = document.querySelector('.nav-links');

if (navToggle && navLinks) {
  navToggle.addEventListener('click', () => {
    navLinks.classList.toggle('open'); // show/hide menu
    navToggle.classList.toggle('active'); // optional icon style
  });
}

// ========== Contact Form Validation ==========
const contactForm = document.querySelector('.contact-form');

if (contactForm) {
  contactForm.addEventListener('submit', e => {
    e.preventDefault();
    let valid = true;

    contactForm.querySelectorAll('input, textarea').forEach(field => {
      if (!field.value.trim()) {
        valid = false;
        field.classList.add('error');
      } else {
        field.classList.remove('error');
      }
    });

    if (valid) {
      alert('✅ Your message has been sent successfully!');
      contactForm.reset();
    } else {
      alert('⚠️ Please fill out all required fields.');
    }
  });
}

// ========== Footer Social Hover ==========
document.querySelectorAll('.footer-social a').forEach(link => {
  link.addEventListener('mouseenter', () => link.classList.add('hovered'));
  link.addEventListener('mouseleave', () => link.classList.remove('hovered'));
});






// ========== Navbar Toggle ==========
const navToggle = document.querySelector('.nav-toggle');
const navLinks = document.querySelector('.nav-links');

if (navToggle && navLinks) {
  navToggle.addEventListener('click', () => {
    navLinks.classList.toggle('open'); // show/hide menu
    navToggle.classList.toggle('active'); // optional icon style
  });
}

// ========== Membership Form Tabs ==========
const tabs = document.querySelectorAll('.form-tabs .tab');
const panels = document.querySelectorAll('.form-panel');

tabs.forEach(tab => {
  tab.addEventListener('click', () => {
    // remove active from all tabs
    tabs.forEach(t => t.classList.remove('active'));
    tab.classList.add('active');

    // show correct panel
    const target = tab.dataset.tab;
    panels.forEach(panel => {
      if (panel.dataset.panel === target) {
        panel.classList.add('show');
      } else {
        panel.classList.remove('show');
      }
    });
  });
});

// ========== Form Validation ==========
document.querySelectorAll('.form-panel form').forEach(form => {
  form.addEventListener('submit', e => {
    e.preventDefault();
    let valid = true;

    form.querySelectorAll('input').forEach(field => {
      if (!field.value.trim()) {
        valid = false;
        field.classList.add('error');
      } else {
        field.classList.remove('error');
      }
    });

    if (valid) {
      alert('✅ Form submitted successfully!');
      form.reset();
    } else {
      alert('⚠️ Please fill out all required fields.');
    }
  });
});

// ========== Footer Social Hover ==========
document.querySelectorAll('.footer-social a').forEach(link => {
  link.addEventListener('mouseenter', () => link.classList.add('hovered'));
  link.addEventListener('mouseleave', () => link.classList.remove('hovered'));
});




// ========== Navbar Toggle ==========
const navToggle = document.querySelector('.nav-toggle');
const navLinks = document.querySelector('.nav-links');

if (navToggle && navLinks) {
  navToggle.addEventListener('click', () => {
    navLinks.classList.toggle('open'); // show/hide menu
    navToggle.classList.toggle('active'); // optional icon style
  });
}

// ========== Error Section Animation ==========
const errorSection = document.querySelector('.error-section h1');
if (errorSection) {
  // subtle pulse animation on "404"
  setInterval(() => {
    errorSection.classList.toggle('pulse');
  }, 1000);
}

// ========== Footer Social Hover ==========
document.querySelectorAll('.footer-social a').forEach(link => {
  link.addEventListener('mouseenter', () => link.classList.add('hovered'));
  link.addEventListener('mouseleave', () => link.classList.remove('hovered'));
});





