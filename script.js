    // =========================================================================
    // Project Details Data
    // =========================================================================
    const projectCases = [
      {
        category: "01 // Design Documentation",
        title: "Portfolio Booklet",
        description: "Personal Portfolio Design Book for my web design class. It sets out my portfolio concept, brand and a Calm Minimal visual style with generous white space, soft muted colors and rounded shapes, plus a mood board.",
        image: "project-booklet.jpg",
        fit: "cover"
      },
      {
        category: "02 // Web Development · Ongoing",
        title: "Local Tourism Landing Page",
        description: "A multi-section landing page built with HTML and CSS that highlights local landmarks, travel tips and cultural events. Currently in progress.",
        image: "data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A//www.w3.org/2000/svg%27%20width%3D%27600%27%20height%3D%27375%27%20viewBox%3D%270%200%20600%20375%27%3E%3Crect%20width%3D%27100%25%27%20height%3D%27100%25%27%20fill%3D%27%23161616%27/%3E%3Ctext%20x%3D%2750%25%27%20y%3D%2750%25%27%20fill%3D%27%23a1a1aa%27%20font-family%3D%27monospace%27%20font-size%3D%2722%27%20letter-spacing%3D%274%27%20text-anchor%3D%27middle%27%20dominant-baseline%3D%27middle%27%3EIN%20PROGRESS%3C/text%3E%3C/svg%3E",
        fit: "cover"
      },
      {
        category: "03 // Interface Design · Ongoing",
        title: "Responsive Portfolio Website",
        description: "A clean, responsive personal portfolio built from scratch with semantic HTML, modern CSS grid layouts and JavaScript. Currently in progress.",
        image: "data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A//www.w3.org/2000/svg%27%20width%3D%27600%27%20height%3D%27375%27%20viewBox%3D%270%200%20600%20375%27%3E%3Crect%20width%3D%27100%25%27%20height%3D%27100%25%27%20fill%3D%27%231c1c1c%27/%3E%3Ctext%20x%3D%2750%25%27%20y%3D%2750%25%27%20fill%3D%27%23f5f5f5%27%20font-family%3D%27monospace%27%20font-size%3D%2722%27%20letter-spacing%3D%274%27%20text-anchor%3D%27middle%27%20dominant-baseline%3D%27middle%27%3EIN%20PROGRESS%3C/text%3E%3C/svg%3E",
        fit: "cover"
      },
      {
        category: "Certification",
        title: "HTML Essentials",
        description: "Awarded by Cisco Networking Academy (JS Institute) for successfully completing HTML Essentials. Completed 23 October 2026.",
        image: "cert-html.jpg",
        fit: "contain"
      }
    ];

    // =========================================================================
    // Header Scroll Border, Scroll Rail & Active Section Highlighting
    // =========================================================================
    const siteHeader = document.getElementById('siteHeader');
    const railProgress = document.getElementById('railProgress');
    const navLinks = document.querySelectorAll('.nav-link');
    const trackedSections = document.querySelectorAll('section[id]');

    function handleScroll() {
      const scrollY = window.scrollY;

      // Toggle header hairline border on scroll
      siteHeader.classList.toggle('scrolled', scrollY > 24);

      // Update right-edge vertical scroll thumb
      const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = scrollableHeight > 0 ? Math.min(Math.max(scrollY / scrollableHeight, 0), 1) : 0;
      if (railProgress) {
        railProgress.style.transform = `translateY(${ratio * 40}px)`;
      }

      // Highlight active section in navigation
      let activeId = '';
      trackedSections.forEach((section) => {
        const offsetTop = section.offsetTop - 180;
        if (scrollY >= offsetTop) {
          activeId = section.getAttribute('id');
        }
      });

      navLinks.forEach((link) => {
        const target = link.getAttribute('href').replace('#', '');
        link.classList.toggle('active', target === activeId);
      });
    }

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    // =========================================================================
    // Interactive Project Detail Modal
    // =========================================================================
    const projectModal = document.getElementById('projectModal');
    const modalPreview = document.getElementById('modalPreview');
    const modalCategory = document.getElementById('modalCategory');
    const modalHeading = document.getElementById('modalHeading');
    const modalText = document.getElementById('modalText');
    const modalCloseBtn = document.getElementById('modalCloseBtn');

    function openModal(index) {
      const item = projectCases[index];
      if (!item) return;
      modalPreview.src = item.image;
      modalPreview.style.objectFit = item.fit || 'cover';
      modalPreview.style.objectPosition = item.fit === 'contain' ? 'center' : 'top';
      modalPreview.style.backgroundColor = item.fit === 'contain' ? 'var(--bg-elevated)' : '';
      modalCategory.textContent = item.category;
      modalHeading.textContent = item.title;
      modalText.textContent = item.description;
      projectModal.classList.add('active');
    }

    function closeModal() {
      projectModal.classList.remove('active');
    }

    document.querySelectorAll('.project-card, .cert-card').forEach((card) => {
      card.addEventListener('click', () => {
        const idx = parseInt(card.getAttribute('data-project-index'), 10);
        openModal(idx);
      });

      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          const idx = parseInt(card.getAttribute('data-project-index'), 10);
          openModal(idx);
        }
      });
    });

    // Certificate viewer (uses the same modal)
    const certMedia = document.getElementById('certMedia');
    const certViewBtn = document.getElementById('certViewBtn');
    certViewBtn.addEventListener('click', () => openModal(3));
    certMedia.addEventListener('click', () => openModal(3));
    certMedia.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openModal(3);
      }
    });

    modalCloseBtn.addEventListener('click', closeModal);
    projectModal.addEventListener('click', (e) => {
      if (e.target === projectModal) closeModal();
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && projectModal.classList.contains('active')) {
        closeModal();
      }
    });

    // =========================================================================
    // One-Click Email Copy to Clipboard
    // =========================================================================
    const copyEmailBtn = document.getElementById('copyEmailBtn');
    const emailAddressText = document.getElementById('emailAddressText');

    copyEmailBtn.addEventListener('click', () => {
      const rawText = emailAddressText.textContent.replace(/^\[|\]$/g, '').trim();
      const tempInput = document.createElement('input');
      tempInput.value = rawText;
      document.body.appendChild(tempInput);
      tempInput.select();
      document.execCommand('copy');
      document.body.removeChild(tempInput);

      copyEmailBtn.textContent = 'Copied';
      setTimeout(() => {
        copyEmailBtn.textContent = 'Copy';
      }, 2200);
    });

    // =========================================================================
    // Contact Form Validation & Feedback
    // =========================================================================
    const contactForm = document.getElementById('contactForm');
    const formFeedback = document.getElementById('formFeedback');

    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const nameVal = document.getElementById('inputName').value.trim();
      const emailVal = document.getElementById('inputEmail').value.trim();
      const subjectVal = document.getElementById('inputSubject').value.trim();
      const messageVal = document.getElementById('inputMessage').value.trim();

      if (!nameVal || !emailVal || !subjectVal || !messageVal) {
        formFeedback.textContent = 'Please complete all required fields before sending.';
        return;
      }

      formFeedback.textContent = `Thank you, ${nameVal}. Your message has been recorded.`;
      contactForm.reset();

      setTimeout(() => {
        formFeedback.textContent = '';
      }, 4500);
    });
  