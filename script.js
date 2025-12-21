//  JavaScript for Vision Mission Goals Section 

    document.addEventListener('DOMContentLoaded', function() {
      // Counter Animation
      function animateCounter() {
        const counters = document.querySelectorAll('.stat-number');

        counters.forEach(counter => {
          const target = parseInt(counter.getAttribute('data-target'));
          const increment = target / 100;
          let current = 0;

          const updateCounter = () => {
            current += increment;
            if (current < target) {
              counter.textContent = Math.ceil(current);
              setTimeout(updateCounter, 20);
            } else {
              counter.textContent = target;
            }
          };

          updateCounter();
        });
      }

      // Intersection Observer for animations
      const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
      };

      const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            // Add animation class to cards
            const cards = entry.target.querySelectorAll('.vmg-card');
            cards.forEach((card, index) => {
              setTimeout(() => {
                card.classList.add('animate-in');
              }, index * 200);
            });

            // Start counter animation
            setTimeout(animateCounter, 800);

            // Stop observing after animation
            observer.unobserve(entry.target);
          }
        });
      }, observerOptions);

      // Observe the vision section
      const visionSection = document.querySelector('.vision-mission-goals-section');
      if (visionSection) {
        observer.observe(visionSection);
      }

      // Smooth scroll for internal links
      document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
          e.preventDefault();
          const target = document.querySelector(this.getAttribute('href'));
          if (target) {
            target.scrollIntoView({
              behavior: 'smooth',
              block: 'start'
            });
          }
          
          // Close mobile navigation menu if open
          const navbarNav = document.getElementById('navbarNav');
          const navbarToggler = document.querySelector('.navbar-toggler');
          if (navbarNav && navbarNav.classList.contains('show')) {
            const bsCollapse = new bootstrap.Collapse(navbarNav, {
              toggle: false
            });
            bsCollapse.hide();
            
            // Reset hamburger menu icon
            if (navbarToggler) {
              const iconAlt = navbarToggler.querySelector('.navbar-toggler-icon-alt');
              if (iconAlt) {
                iconAlt.classList.remove('active');
              }
            }
          }
        });
      });

      // Parallax effect for floating shapes
      window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const rate = scrolled * -0.5;

        const floatingShapes = document.querySelectorAll('.floating-shape');
        floatingShapes.forEach((shape, index) => {
          const speed = (index + 1) * 0.3;
          shape.style.transform = `translateY(${rate * speed}px) rotate(${scrolled * 0.1}deg)`;
        });
      });

      // Card hover effects enhancement
      const cards = document.querySelectorAll('.vmg-card');
      cards.forEach(card => {
        card.addEventListener('mouseenter', function() {
          this.style.transform = 'translateY(-15px) scale(1.03)';
        });

        card.addEventListener('mouseleave', function() {
          this.style.transform = 'translateY(0) scale(1)';
        });
      });

      // Goal bullets interactive effects
      const goalBullets = document.querySelectorAll('.goal-bullet');
      goalBullets.forEach(bullet => {
        bullet.addEventListener('click', function() {
          this.style.transform = 'translateX(10px) scale(1.02)';
          setTimeout(() => {
            this.style.transform = 'translateX(0) scale(1)';
          }, 300);
        });
      });
    });
 