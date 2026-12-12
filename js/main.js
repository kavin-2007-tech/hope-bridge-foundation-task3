/* ==========================================================================
   HopeBridge Foundation — Interactive JavaScript
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Dynamic Footer Year
  const yearEl = document.getElementById('currentYear');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // 2. Sticky Header & Back-to-Top Visibility
  const header = document.getElementById('siteHeader');
  const backToTopBtn = document.getElementById('backToTop');

  const handleScroll = () => {
    const scrollY = window.scrollY;
    if (header) header.classList.toggle('scrolled', scrollY > 24);
    if (backToTopBtn) backToTopBtn.classList.toggle('visible', scrollY > 500);
  };

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // 3. Mobile Navigation Drawer
  const menuToggle = document.getElementById('menuToggle');
  const mobileNav = document.getElementById('mobileNav');
  const mobileLinks = document.querySelectorAll('.mobile-nav-link, .mobile-donate-btn');

  const setMobileMenu = (open) => {
    if (!menuToggle || !mobileNav) return;
    menuToggle.setAttribute('aria-expanded', String(open));
    mobileNav.setAttribute('aria-hidden', String(!open));
    mobileNav.classList.toggle('open', open);
  };

  if (menuToggle) {
    menuToggle.addEventListener('click', () => {
      const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
      setMobileMenu(!isOpen);
    });
  }

  mobileLinks.forEach((link) => {
    link.addEventListener('click', () => setMobileMenu(false));
  });

  // 4. Active Nav Link Highlighting on Scroll
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('main section[id]');

  if ('IntersectionObserver' in window && sections.length) {
    const navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute('id');
            navLinks.forEach((link) => {
              link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
            });
          }
        });
      },
      { rootMargin: '-40% 0px -50% 0px' }
    );

    sections.forEach((sec) => navObserver.observe(sec));
  }

  // 5. Scroll Reveal Animations
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && revealEls.length) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    revealEls.forEach((el) => revealObserver.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('visible'));
  }

  // 6. Animated Impact Counters
  const statNumbers = document.querySelectorAll('.stat-number');
  let countersStarted = false;

  const animateCounters = () => {
    if (countersStarted) return;
    countersStarted = true;

    statNumbers.forEach((el) => {
      const target = Number(el.dataset.target || 0);
      const suffix = el.dataset.suffix || '';
      const duration = 1500;
      const startTime = performance.now();

      const update = (now) => {
        const progress = Math.min((now - startTime) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        const current = Math.floor(eased * target);
        el.textContent = `${current.toLocaleString()}${suffix}`;
        if (progress < 1) {
          requestAnimationFrame(update);
        } else {
          el.textContent = `${target.toLocaleString()}${suffix}`;
        }
      };

      requestAnimationFrame(update);
    });
  };

  const statsGrid = document.querySelector('.stats-grid');
  if (statsGrid && 'IntersectionObserver' in window) {
    const statsObserver = new IntersectionObserver(
      (entries, observer) => {
        if (entries[0].isIntersecting) {
          animateCounters();
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );
    statsObserver.observe(statsGrid);
  } else {
    animateCounters();
  }

  // 7. Project Category Filter & Service Jump Links
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  const applyProjectFilter = (category) => {
    filterBtns.forEach((btn) => {
      const isMatch = btn.dataset.filter === category;
      btn.classList.toggle('active', isMatch);
      btn.setAttribute('aria-selected', String(isMatch));
    });

    projectCards.forEach((card) => {
      const match = category === 'all' || card.dataset.category === category;
      card.classList.toggle('hidden', !match);
    });
  };

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => applyProjectFilter(btn.dataset.filter));
  });

  document.querySelectorAll('[data-filter-jump]').forEach((link) => {
    link.addEventListener('click', () => {
      applyProjectFilter(link.dataset.filterJump);
    });
  });

  // 8. Project Details Modal
  const projectDetails = {
    brightminds: {
      title: 'BrightMinds Learning Hubs',
      meta: 'Riverside District • Education • 1,200+ Students Reached',
      summary:
        'BrightMinds transforms underutilized neighborhood halls into solar-powered evening study centers. Each hub provides high-speed offline STEM libraries, one-on-one tutoring, and annual school supply kits.',
      milestones: [
        '10 of 12 community learning hubs fully operational',
        '360 tablets loaded with interactive math & science curricula',
        '94% grade-level literacy improvement among regular attendees',
      ],
    },
    carewheels: {
      title: 'CareWheels Mobile Clinics',
      meta: 'GreenValley & Rural Wards • Healthcare • 4,500+ Patients Treated',
      summary:
        'CareWheels bridges the last-mile healthcare gap by bringing licensed physicians, nurses, and diagnostic tools directly to neighborhoods without nearby clinics.',
      milestones: [
        '2 custom-outfitted mobile medical vans operating 6 days a week',
        '1,800+ preventive pediatric & maternal screenings completed',
        'Free essential medicine dispensary & clean-water testing kits',
      ],
    },
    nourishhope: {
      title: 'NourishHope Food Network',
      meta: 'Eastside Communities • Food & Nutrition • 3,200+ Families Supported',
      summary:
        'Working alongside regional family farms, NourishHope rescues surplus fresh produce and pairs it with fortified grains to deliver weekly nutrition boxes and hot school meals.',
      milestones: [
        '48,000+ balanced meals served across 14 partner schools',
        '8 community rooftop & backyard kitchen gardens established',
        'Zero-waste cold storage hub reducing spoilage by 65%',
      ],
    },
    greencanopy: {
      title: 'GreenCanopy Reforestation',
      meta: 'Metro Green Belt • Environment • 18,500+ Native Trees Planted',
      summary:
        'GreenCanopy empowers local youth eco-clubs to restore urban heat islands, plant drought-resilient native trees, and build rainwater harvesting trenches.',
      milestones: [
        'Phase 1 goal of 15,000 trees exceeded (18,500+ planted)',
        '89% 2-year sapling survival rate through community stewardship',
        '12 neighborhood schools equipped with rainwater collection',
      ],
    },
  };

  const projectModal = document.getElementById('projectModal');
  const modalBody = document.getElementById('modalBody');
  const modalClose = document.getElementById('modalClose');

  const openModal = (key) => {
    const data = projectDetails[key];
    if (!data || !projectModal || !modalBody) return;

    modalBody.innerHTML = `
      <h3 id="modalTitle">${data.title}</h3>
      <div class="modal-meta">${data.meta}</div>
      <p>${data.summary}</p>
      <div class="modal-milestones">
        <h4>Key Milestones &amp; Impact</h4>
        <ul>
          ${data.milestones.map((item) => `<li>${item}</li>`).join('')}
        </ul>
      </div>
      <a href="#donate" class="btn btn-accent modal-support-btn">Support This Project</a>
    `;

    const supportBtn = modalBody.querySelector('.modal-support-btn');
    if (supportBtn) {
      supportBtn.addEventListener('click', closeModal);
    }

    projectModal.classList.add('open');
    projectModal.setAttribute('aria-hidden', 'false');
  };

  const closeModal = () => {
    if (!projectModal) return;
    projectModal.classList.remove('open');
    projectModal.setAttribute('aria-hidden', 'true');
  };

  document.querySelectorAll('.project-detail-btn').forEach((btn) => {
    btn.addEventListener('click', () => openModal(btn.dataset.project));
  });

  if (modalClose) modalClose.addEventListener('click', closeModal);
  if (projectModal) {
    projectModal.addEventListener('click', (e) => {
      if (e.target === projectModal) closeModal();
    });
  }

  // 9. Gallery Lightbox
  const galleryItems = Array.from(document.querySelectorAll('.gallery-item'));
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxCaption = document.getElementById('lightboxCaption');
  const lightboxClose = document.getElementById('lightboxClose');
  const lightboxPrev = document.getElementById('lightboxPrev');
  const lightboxNext = document.getElementById('lightboxNext');
  let currentGalleryIndex = 0;

  const showLightboxImage = (index) => {
    if (!galleryItems.length || !lightboxImg || !lightboxCaption) return;
    currentGalleryIndex = (index + galleryItems.length) % galleryItems.length;
    const item = galleryItems[currentGalleryIndex];
    const img = item.querySelector('img');
    lightboxImg.src = img.src;
    lightboxImg.alt = img.alt;
    lightboxCaption.textContent = item.dataset.caption || img.alt;
  };

  const openLightbox = (index) => {
    if (!lightbox) return;
    showLightboxImage(index);
    lightbox.classList.add('open');
    lightbox.setAttribute('aria-hidden', 'false');
  };

  const closeLightbox = () => {
    if (!lightbox) return;
    lightbox.classList.remove('open');
    lightbox.setAttribute('aria-hidden', 'true');
  };

  galleryItems.forEach((item, index) => {
    item.addEventListener('click', () => openLightbox(index));
    item.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openLightbox(index);
      }
    });
  });

  if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
  if (lightboxPrev) lightboxPrev.addEventListener('click', () => showLightboxImage(currentGalleryIndex - 1));
  if (lightboxNext) lightboxNext.addEventListener('click', () => showLightboxImage(currentGalleryIndex + 1));
  if (lightbox) {
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) closeLightbox();
    });
  }

  // Global Keyboard Shortcuts
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeModal();
      closeLightbox();
      setMobileMenu(false);
    } else if (lightbox && lightbox.classList.contains('open')) {
      if (e.key === 'ArrowLeft') showLightboxImage(currentGalleryIndex - 1);
      if (e.key === 'ArrowRight') showLightboxImage(currentGalleryIndex + 1);
    }
  });

  // 10. Donate Tier Selection & Pledge Form (No Paid Gateway)
  const tierBtns = document.querySelectorAll('.tier-btn');
  const customAmountInput = document.getElementById('customAmount');
  const impactText = document.getElementById('impactText');
  const pledgeForm = document.getElementById('pledgeForm');
  const pledgeFeedback = document.getElementById('pledgeFeedback');

  const updateImpactMessage = (amount) => {
    if (!impactText) return;
    if (amount >= 250) {
      impactText.textContent = `Your $${amount} pledge plants & nurtures 50+ native trees and equips a solar study hub.`;
    } else if (amount >= 100) {
      impactText.textContent = `Your $${amount} pledge funds free medical screenings and medicines for 15+ patients.`;
    } else if (amount >= 50) {
      impactText.textContent = `Your $${amount} pledge supplies a family of four with 2 weeks of fresh produce and nutrition staples.`;
    } else {
      impactText.textContent = `Your $${amount} pledge provides a student with essential school supplies and learning workbooks.`;
    }
  };

  tierBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      tierBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      const amt = Number(btn.dataset.amount);
      if (customAmountInput) customAmountInput.value = amt;
      if (impactText) impactText.textContent = btn.dataset.impact;
    });
  });

  if (customAmountInput) {
    customAmountInput.addEventListener('input', () => {
      const val = Math.max(5, Number(customAmountInput.value) || 0);
      tierBtns.forEach((btn) => {
        btn.classList.toggle('active', Number(btn.dataset.amount) === val);
      });
      updateImpactMessage(val);
    });
  }

  if (pledgeForm && pledgeFeedback) {
    pledgeForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('donorName').value.trim();
      const email = document.getElementById('donorEmail').value.trim();
      const method = document.getElementById('donorMethod').value;
      const amount = Number(customAmountInput ? customAmountInput.value : 50);

      if (!name || !email || !email.includes('@') || amount < 5) {
        pledgeFeedback.className = 'form-feedback error';
        pledgeFeedback.textContent = 'Please enter your name, a valid email address, and an amount of at least $5.';
        return;
      }

      const refId = `HB-${Math.floor(100000 + Math.random() * 900000)}`;
      pledgeFeedback.className = 'form-feedback success';
      pledgeFeedback.textContent = `Thank you, ${name}! Your $${amount} pledge (${refId}) via ${method} is recorded. Please use the transfer details on the right to complete your gift.`;
      pledgeForm.reset();
      if (customAmountInput) customAmountInput.value = amount;
    });
  }

  // 11. Copy-to-Clipboard Buttons with Toast
  const toast = document.getElementById('toast');
  let toastTimer;

  const showToast = (message) => {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 2600);
  };

  document.querySelectorAll('.copy-btn').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const text = btn.dataset.copy;
      try {
        await navigator.clipboard.writeText(text);
        showToast(`Copied "${text}" to clipboard`);
      } catch {
        showToast(`Ready to copy: ${text}`);
      }
    });
  });

  // 12. Contact Form & Newsletter Form
  const contactForm = document.getElementById('contactForm');
  const contactFeedback = document.getElementById('contactFeedback');

  if (contactForm && contactFeedback) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('contactName').value.trim();
      const email = document.getElementById('contactEmail').value.trim();
      const message = document.getElementById('contactMessage').value.trim();

      if (!name || !email || !email.includes('@') || message.length < 10) {
        contactFeedback.className = 'form-feedback error';
        contactFeedback.textContent = 'Please complete your name, a valid email address, and a message (at least 10 characters).';
        return;
      }

      contactFeedback.className = 'form-feedback success';
      contactFeedback.textContent = `Thank you, ${name}! Your message has been received by our team. We will reply to ${email} within 1–2 business days.`;
      contactForm.reset();
    });
  }

  const newsletterForm = document.getElementById('newsletterForm');
  const newsletterFeedback = document.getElementById('newsletterFeedback');

  if (newsletterForm && newsletterFeedback) {
    newsletterForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const emailInput = document.getElementById('newsletterEmail');
      const email = emailInput.value.trim();

      if (!email || !email.includes('@')) {
        newsletterFeedback.className = 'form-feedback error';
        newsletterFeedback.textContent = 'Please enter a valid email address.';
        return;
      }

      newsletterFeedback.className = 'form-feedback success';
      newsletterFeedback.textContent = `Subscribed ${email} to HopeBridge quarterly updates!`;
      newsletterForm.reset();
    });
  }
});
