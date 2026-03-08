

(function() {
  'use strict';

  
  // LIQUID CURSOR EFFECT
  
  const cursor = document.getElementById('cursor');
  const trail = document.getElementById('trail');
  

  const isTouchDevice = window.matchMedia('(pointer: coarse)').matches;
  
  if (!isTouchDevice && cursor && trail) {
    let mouseX = 0;
    let mouseY = 0;
    let cursorX = 0;
    let cursorY = 0;
    let trailX = 0;
    let trailY = 0;
    
    document.addEventListener('mousemove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    }, { passive: true });
    
    function animateCursor() {
      cursorX += (mouseX - cursorX) * 0.15;
      cursorY += (mouseY - cursorY) * 0.15;
      trailX += (mouseX - trailX) * 0.08;
      trailY += (mouseY - trailY) * 0.08;
      
      cursor.style.transform = `translate(${cursorX - 10}px, ${cursorY - 10}px)`;
      trail.style.transform = `translate(${trailX - 20}px, ${trailY - 20}px)`;
      
      requestAnimationFrame(animateCursor);
    }
    
    animateCursor();
    
     const interactiveElements = document.querySelectorAll('a, button, .magnetic');
    interactiveElements.forEach(el => {
      el.addEventListener('mouseenter', () => {
        cursor.style.transform = `translate(${cursorX - 10}px, ${cursorY - 10}px) scale(2)`;
        cursor.style.background = '#FF0055';
      });
      
      el.addEventListener('mouseleave', () => {
        cursor.style.transform = `translate(${cursorX - 10}px, ${cursorY - 10}px) scale(1)`;
        cursor.style.background = '#00F0FF';
      });
    });
  }

  
  // MAGNETIC BUTTON EFFECT
  
  const magneticElements = document.querySelectorAll('.magnetic');
  
  if (!isTouchDevice) {
    magneticElements.forEach(el => {
      el.addEventListener('mousemove', (e) => {
        const rect = el.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;
        
        el.style.transform = `translate(${x * 0.3}px, ${y * 0.3}px)`;
      });
      
      el.addEventListener('mouseleave', () => {
        el.style.transform = 'translate(0, 0)';
      });
    });
  }

  
  // NAVIGATION SCROLL EFFECT
  
  const mainNav = document.getElementById('mainNav');
  const floatingNav = document.getElementById('floatingNav');
  let lastScrollY = 0;
  
  function handleScroll() {
    const scrollY = window.scrollY;
    
    // Show floating nav after scrolling past hero
    if (scrollY > window.innerHeight * 0.5) {
      floatingNav?.classList.add('visible');
    } else {
      floatingNav?.classList.remove('visible');
    }
    
    lastScrollY = scrollY;
  }
  
  window.addEventListener('scroll', handleScroll, { passive: true });

  
  // MOBILE MENU
  
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const mobileMenu = document.getElementById('mobileMenu');
  
  if (mobileMenuBtn && mobileMenu) {
    mobileMenuBtn.addEventListener('click', () => {
      mobileMenuBtn.classList.toggle('active');
      mobileMenu.classList.toggle('active');
      document.body.style.overflow = mobileMenu.classList.contains('active') ? 'hidden' : '';
    });
    
    // Close menu on link click
    mobileMenu.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        mobileMenuBtn.classList.remove('active');
        mobileMenu.classList.remove('active');
        document.body.style.overflow = '';
      });
    });
  }

  
  // SCROLL ANIMATIONS (Intersection Observer)
  
  const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.1
  };
  
  const scrollObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        scrollObserver.unobserve(entry.target);
      }
    });
  }, observerOptions);
  
  // Observe morph card
  const morphCard = document.getElementById('morphCard');
  if (morphCard) {
    scrollObserver.observe(morphCard);
  }
  
  // Observe service items for stagger animation
  const serviceItems = document.querySelectorAll('[data-service]');
  serviceItems.forEach((item, index) => {
    item.style.opacity = '0';
    item.style.transform = 'translateX(-30px)';
    item.style.transition = `all 0.6s cubic-bezier(0.19, 1, 0.22, 1) ${index * 0.1}s`;
    
    const itemObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateX(0)';
          itemObserver.unobserve(entry.target);
        }
      });
    }, observerOptions);
    
    itemObserver.observe(item);
  });

  
  // PROJECT FILTER (Projects Page)
  
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('[data-category]');
  
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      // Update active button
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      
      const filter = btn.dataset.filter;
      
      // Filter projects
      projectCards.forEach(card => {
        const category = card.dataset.category;
        
        if (filter === 'all' || category === filter) {
          card.style.display = 'grid';
          card.style.opacity = '0';
          card.style.transform = 'translateY(30px)';
          
          setTimeout(() => {
            card.style.transition = 'all 0.5s cubic-bezier(0.19, 1, 0.22, 1)';
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
          }, 50);
        } else {
          card.style.opacity = '0';
          card.style.transform = 'translateY(30px)';
          
          setTimeout(() => {
            card.style.display = 'none';
          }, 300);
        }
      });
    });
  });

  
  // TESTIMONIALS SLIDER
  
  const testimonialSlider = document.getElementById('testimonialSlider');
  const prevBtn = document.getElementById('prevTestimonial');
  const nextBtn = document.getElementById('nextTestimonial');
  const dotsContainer = document.getElementById('testimonialDots');
  
  if (testimonialSlider) {
    const slides = testimonialSlider.querySelectorAll('.testimonial-slide');
    const dots = dotsContainer?.querySelectorAll('.dot');
    let currentSlide = 0;
    let autoSlideInterval;
    
    function showSlide(index) {
      slides.forEach((slide, i) => {
        slide.classList.toggle('active', i === index);
      });
      
      dots?.forEach((dot, i) => {
        dot.classList.toggle('active', i === index);
      });
      
      currentSlide = index;
    }
    
    function nextSlide() {
      showSlide((currentSlide + 1) % slides.length);
    }
    
    function prevSlide() {
      showSlide((currentSlide - 1 + slides.length) % slides.length);
    }
    
    nextBtn?.addEventListener('click', () => {
      nextSlide();
      resetAutoSlide();
    });
    
    prevBtn?.addEventListener('click', () => {
      prevSlide();
      resetAutoSlide();
    });
    
    dots?.forEach((dot, index) => {
      dot.addEventListener('click', () => {
        showSlide(index);
        resetAutoSlide();
      });
    });
    
    function startAutoSlide() {
      autoSlideInterval = setInterval(nextSlide, 5000);
    }
    
    function resetAutoSlide() {
      clearInterval(autoSlideInterval);
      startAutoSlide();
    }
    
    startAutoSlide();
  }

  
  // CONTACT FORM
  
  const contactForm = document.getElementById('contactForm');
  const submitBtn = document.getElementById('submitBtn');
  const successMessage = document.getElementById('successMessage');
  
  if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      
      // Show loading state
      submitBtn.classList.add('loading');
      submitBtn.disabled = true;
      
      // Simulate form submission
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Show success message
      submitBtn.classList.remove('loading');
      successMessage.classList.add('visible');
      
      // Reset form
      contactForm.reset();
    });
  }

  
  // FAQ ACCORDION
  
  const faqItems = document.querySelectorAll('.faq-item');
  
  faqItems.forEach(item => {
    const question = item.querySelector('.faq-question');
    
    question.addEventListener('click', () => {
      const isActive = item.classList.contains('active');
      
      // Close all items
      faqItems.forEach(i => i.classList.remove('active'));
      
      // Open clicked item if it wasn't active
      if (!isActive) {
        item.classList.add('active');
      }
    });
  });

  
  // PARALLAX EFFECT ON SCROLL
  
  const parallaxElements = document.querySelectorAll('.project-image img');
  
  if (!isTouchDevice && parallaxElements.length > 0) {
    let ticking = false;
    
    window.addEventListener('scroll', () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          const scrollY = window.scrollY;
          
          parallaxElements.forEach(el => {
            const rect = el.getBoundingClientRect();
            const centerY = rect.top + rect.height / 2;
            const viewportCenter = window.innerHeight / 2;
            const distance = (centerY - viewportCenter) / viewportCenter;
            
            el.style.transform = `translateY(${distance * -20}px) scale(1.1)`;
          });
          
          ticking = false;
        });
        
        ticking = true;
      }
    }, { passive: true });
  }

  
  // KINETIC TEXT SKEW ON SCROLL
  
  const servicesList = document.querySelector('.services-list');
  
  if (!isTouchDevice && servicesList) {
    let lastScrollTop = 0;
    let ticking = false;
    
    window.addEventListener('scroll', () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          const scrollTop = window.scrollY;
          const velocity = scrollTop - lastScrollTop;
          const skewAmount = Math.min(Math.max(velocity * 0.05, -5), 5);
          
          servicesList.style.transform = `skewX(${skewAmount}deg)`;
          
          // Reset skew after scroll stops
          setTimeout(() => {
            servicesList.style.transform = 'skewX(0deg)';
          }, 100);
          
          lastScrollTop = scrollTop;
          ticking = false;
        });
        
        ticking = true;
      }
    }, { passive: true });
  }

  
  // SMOOTH SCROLL FOR ANCHOR LINKS
  
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      
      if (target) {
        target.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    });
  });

  
  // REVEAL ANIMATIONS ON SCROLL
  
  const revealElements = document.querySelectorAll('.project-card, .process-step, .info-card');
  
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
        revealObserver.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  });
  
  revealElements.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'all 0.6s cubic-bezier(0.19, 1, 0.22, 1)';
    revealObserver.observe(el);
  });

  
  // PAGE LOAD ANIMATIONS
  
  window.addEventListener('load', () => {
    document.body.classList.add('loaded');
    
    // Trigger hero animations
    const heroElements = document.querySelectorAll('[data-animate]');
    heroElements.forEach((el, index) => {
      el.style.animationDelay = `${0.3 + index * 0.2}s`;
    });
  });

  
  // PERFORMANCE: CLEANUP ON PAGE HIDE
  
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      // Pause expensive animations when tab is hidden
      document.body.classList.add('tab-hidden');
    } else {
      document.body.classList.remove('tab-hidden');
    }
  });

})();
