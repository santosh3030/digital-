document.addEventListener('DOMContentLoaded', () => {
    /* -------------------------------------------------------------
       01. PRELOADER ANIMATION
    ------------------------------------------------------------- */
    const preloader = document.getElementById('preloader');
    const preloaderText = document.getElementById('preloader-text');
    const phrases = ["We Build", "We Brand", "We Grow", "NEXUS."];
    let phraseIndex = 0;

    if (preloader && preloaderText) {
        document.body.classList.add('preloading');
        
        const phraseInterval = setInterval(() => {
            preloaderText.style.opacity = '0';
            setTimeout(() => {
                phraseIndex++;
                if (phraseIndex < phrases.length) {
                    preloaderText.textContent = phrases[phraseIndex];
                    preloaderText.style.opacity = '1';
                } else {
                    clearInterval(phraseInterval);
                    preloader.classList.add('hide');
                    setTimeout(() => {
                        document.body.classList.remove('preloading');
                        preloader.style.display = 'none';
                    }, 800);
                }
            }, 200);
        }, 500);
    }

    /* -------------------------------------------------------------
       02. MOBILE MENU TOGGLE
    ------------------------------------------------------------- */
    const mobileMenuToggle = document.getElementById('mobile-menu-toggle');
    const navLinks = document.getElementById('nav-links');

    if (mobileMenuToggle && navLinks) {
        mobileMenuToggle.addEventListener('click', () => {
            const isOpen = navLinks.classList.toggle('mobile-open');
            mobileMenuToggle.classList.toggle('active', isOpen);
            document.body.style.overflow = isOpen ? 'hidden' : 'auto';
        });

        // Close menu on link or mobile CTA click
        navLinks.querySelectorAll('a, button').forEach(item => {
            item.addEventListener('click', () => {
                navLinks.classList.remove('mobile-open');
                mobileMenuToggle.classList.remove('active');
                document.body.style.overflow = 'auto';
            });
        });
    }

    /* -------------------------------------------------------------
       03. SCROLL OBSERVER & SCROLLSPY
    ------------------------------------------------------------- */
    const observerOptions = {
        root: null,
        rootMargin: '0px 0px -50px 0px',
        threshold: 0.15
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);

    document.querySelectorAll('.fade-in-up').forEach(el => observer.observe(el));

    // ScrollSpy for Nav Links
    const sections = document.querySelectorAll('section[id]');
    window.addEventListener('scroll', () => {
        let scrollY = window.pageYOffset;
        sections.forEach(current => {
            const sectionHeight = current.offsetHeight;
            const sectionTop = current.offsetTop - 120;
            const sectionId = current.getAttribute('id');
            const navLink = document.querySelector(`.nav-links a[href*=${sectionId}]`);

            if (navLink) {
                if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                    navLink.classList.add('active');
                } else {
                    navLink.classList.remove('active');
                }
            }
        });
    });

    /* -------------------------------------------------------------
       04. FAQ ACCORDION LOGIC
    ------------------------------------------------------------- */
    const faqItems = document.querySelectorAll('.faq-item');

    faqItems.forEach(item => {
        const trigger = item.querySelector('.faq-trigger');
        trigger.addEventListener('click', () => {
            const isActive = item.classList.contains('active');
            
            // Close all items
            faqItems.forEach(i => {
                i.classList.remove('active');
                i.querySelector('.faq-trigger').setAttribute('aria-expanded', 'false');
            });

            // Toggle clicked item
            if (!isActive) {
                item.classList.add('active');
                trigger.setAttribute('aria-expanded', 'true');
            }
        });
    });

    /* -------------------------------------------------------------
       05. PROJECT MODAL & SERVICE PRE-SELECTION
    ------------------------------------------------------------- */
    const projectModal = document.getElementById('project-modal');
    const modalCloseBtn = document.getElementById('modal-close-btn');
    const openModalBtns = document.querySelectorAll('.open-project-modal');

    openModalBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const preSelectedService = btn.getAttribute('data-service');
            
            if (preSelectedService) {
                // Pre-check corresponding service checkbox
                const checkboxes = projectModal.querySelectorAll('input[name="services"]');
                checkboxes.forEach(cb => {
                    cb.checked = (cb.value === preSelectedService);
                });
            }

            projectModal.classList.add('active');
            document.body.style.overflow = 'hidden';
        });
    });

    if (modalCloseBtn) {
        modalCloseBtn.addEventListener('click', () => {
            projectModal.classList.remove('active');
            document.body.style.overflow = 'auto';
        });
    }

    projectModal.addEventListener('click', (e) => {
        if (e.target === projectModal) {
            projectModal.classList.remove('active');
            document.body.style.overflow = 'auto';
        }
    });

    /* -------------------------------------------------------------
       06. CASE STUDY MODAL DYNAMIC POPUP
    ------------------------------------------------------------- */
    const caseStudyModal = document.getElementById('case-study-modal');
    const csModalCloseBtn = document.getElementById('cs-modal-close-btn');
    const csModalBody = document.getElementById('cs-modal-body');
    const viewCaseStudyBtns = document.querySelectorAll('.view-case-study');

    const caseStudyData = {
        '01': {
            title: "E-Commerce Experience",
            industry: "Retail",
            challenge: "Replace a slow legacy web shop with a modern, high-converting customer shopping journey with instant search and checkout.",
            built: ["E-commerce Website", "Product Management", "Shopping Cart", "Payment Integration", "Order Management", "Admin Dashboard"],
            results: ["140% Increase in Mobile Conversion", "45% Reduction in Bounce Rate", "Sub-second Page Load Speed"],
            image: "assets/portfolio_ecommerce.png"
        },
        '02': {
            title: "Business Management Platform",
            industry: "Services",
            challenge: "Replace manual business processes, spreadsheets, and emails with a centralized digital management portal for staff and clients.",
            built: ["Custom Dashboard", "Customer Management", "Staff Management", "Reporting", "Role-Based Access", "Automated Workflows"],
            results: ["60% Time Saved on Admin Work", "Real-Time Project & Inventory Tracking", "Zero Data Loss"],
            image: "assets/portfolio_platform.png"
        },
        '03': {
            title: "Brand & Digital Presence",
            industry: "Startup",
            challenge: "Build a modern visual identity, website, and social launch strategy to position a new startup as an industry leader from day one.",
            built: ["Brand Identity", "Logo Design", "Corporate Website", "Social Media Identity", "Marketing Creatives", "Digital Launch Strategy"],
            results: ["Successfully Launched in 4 Weeks", "10,000+ Unique Launch Visitors", "Featured in Industry Media"],
            image: "assets/portfolio_branding.png"
        }
    };

    viewCaseStudyBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const projectId = btn.getAttribute('data-project');
            const data = caseStudyData[projectId];

            if (data && csModalBody) {
                csModalBody.innerHTML = `
                    <div class="cs-detail-header">
                        <span class="modal-tag">Case Study — Project ${projectId}</span>
                        <h3 class="modal-title">${data.title}</h3>
                        <p class="portfolio-industry" style="margin-top: 4px;">Industry: ${data.industry}</p>
                    </div>

                    <div style="margin: 20px 0; border-radius: 16px; overflow: hidden; height: 220px;">
                        <img src="${data.image}" alt="${data.title}" style="width:100%; height:100%; object-fit:cover;">
                    </div>

                    <div style="margin-bottom: 20px;">
                        <h4 style="font-size: 1.1rem; color: var(--accent-cyan); margin-bottom: 6px;">The Challenge</h4>
                        <p style="color: var(--text-secondary); font-size: 0.95rem;">${data.challenge}</p>
                    </div>

                    <div style="margin-bottom: 20px;">
                        <h4 style="font-size: 1.1rem; color: var(--accent-cyan); margin-bottom: 8px;">What We Built</h4>
                        <div class="tags-cloud">
                            ${data.built.map(item => `<span>${item}</span>`).join('')}
                        </div>
                    </div>

                    <div style="margin-bottom: 28px;">
                        <h4 style="font-size: 1.1rem; color: var(--accent-cyan); margin-bottom: 8px;">Key Business Impact</h4>
                        <ul style="padding-left: 18px; color: var(--text-secondary); font-size: 0.95rem;">
                            ${data.results.map(r => `<li style="margin-bottom: 4px;">${r}</li>`).join('')}
                        </ul>
                    </div>

                    <button class="btn btn-primary btn-large open-project-modal width-full" onclick="document.getElementById('case-study-modal').classList.remove('active'); document.getElementById('project-modal').classList.add('active');">
                        <span>Start a Similar Project →</span>
                    </button>
                `;

                caseStudyModal.classList.add('active');
                document.body.style.overflow = 'hidden';
            }
        });
    });

    if (csModalCloseBtn) {
        csModalCloseBtn.addEventListener('click', () => {
            caseStudyModal.classList.remove('active');
            document.body.style.overflow = 'auto';
        });
    }

    caseStudyModal.addEventListener('click', (e) => {
        if (e.target === caseStudyModal) {
            caseStudyModal.classList.remove('active');
            document.body.style.overflow = 'auto';
        }
    });

    /* -------------------------------------------------------------
       07. COPY EMAIL & TOAST NOTIFICATION
    ------------------------------------------------------------- */
    const copyEmailBtn = document.getElementById('copy-email-btn');
    const toast = document.getElementById('toast');
    const toastMessage = document.getElementById('toast-message');

    function showToast(msg) {
        if (toast && toastMessage) {
            toastMessage.textContent = msg;
            toast.classList.add('active');
            setTimeout(() => {
                toast.classList.remove('active');
            }, 3000);
        }
    }

    if (copyEmailBtn) {
        copyEmailBtn.addEventListener('click', () => {
            const email = "hello@yourcompany.com";
            navigator.clipboard.writeText(email).then(() => {
                showToast("Email address copied to clipboard!");
            }).catch(() => {
                showToast("Email: hello@yourcompany.com");
            });
        });
    }

    /* -------------------------------------------------------------
       08. FORM SUBMISSION HANDLER
    ------------------------------------------------------------- */
    const projectForm = document.getElementById('project-form');
    if (projectForm) {
        projectForm.addEventListener('submit', (e) => {
            e.preventDefault();
            projectModal.classList.remove('active');
            document.body.style.overflow = 'auto';
            showToast("Thank you! Your project inquiry has been received.");
            projectForm.reset();
        });
    }
});
