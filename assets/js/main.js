const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => { if (entry.isIntersecting) entry.target.classList.add('in'); });
    }, { threshold: 0.12 });
    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));


    const caseSlides = document.querySelectorAll('.case-slide');
    const casePrev = document.querySelector('.case-arrow-prev');
    const caseNext = document.querySelector('.case-arrow-next');
    let activeCaseIndex = 0;

    const showCase = (index) => {
      if (!caseSlides.length) return;
      activeCaseIndex = (index + caseSlides.length) % caseSlides.length;
      caseSlides.forEach((slide, slideIndex) => {
        const isActive = slideIndex === activeCaseIndex;
        slide.classList.toggle('is-active', isActive);
        slide.setAttribute('aria-hidden', String(!isActive));
      });
    };

    showCase(activeCaseIndex);

    if (casePrev && caseNext && caseSlides.length) {
      casePrev.addEventListener('click', () => showCase(activeCaseIndex - 1));
      caseNext.addEventListener('click', () => showCase(activeCaseIndex + 1));
    }


    const siteNav = document.querySelector('.site-nav');
    const heroSection = document.querySelector('.hero');
    const siteNavToggle = document.querySelector('.site-nav-toggle');
    const siteNavLinks = document.querySelectorAll('.site-nav-links a');

    if (siteNav && siteNavToggle) {
      siteNavToggle.addEventListener('click', () => {
        const isOpen = siteNav.classList.toggle('is-open');
        siteNavToggle.setAttribute('aria-expanded', String(isOpen));
        siteNavToggle.setAttribute('aria-label', isOpen ? 'Cerrar menú' : 'Abrir menú');
      });

      siteNavLinks.forEach(link => {
        link.addEventListener('click', () => {
          siteNav.classList.remove('is-open');
          siteNavToggle.setAttribute('aria-expanded', 'false');
          siteNavToggle.setAttribute('aria-label', 'Abrir menú');
        });
      });
    }

    const updateSiteNav = () => {
      if (!siteNav || !heroSection) return;
      const heroHeight = heroSection.offsetHeight;
      const scrollY = window.scrollY || window.pageYOffset;
      siteNav.classList.toggle('is-stuck', scrollY > 24);
      siteNav.classList.toggle('is-scrolled', scrollY > heroHeight * 0.5);
    };

    updateSiteNav();
    window.addEventListener('scroll', updateSiteNav, { passive:true });
    window.addEventListener('resize', () => {
      updateSiteNav();
      if (window.innerWidth > 900 && siteNav && siteNavToggle) {
        siteNav.classList.remove('is-open');
        siteNavToggle.setAttribute('aria-expanded', 'false');
        siteNavToggle.setAttribute('aria-label', 'Abrir menú');
      }
    });
