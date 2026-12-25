document.addEventListener('DOMContentLoaded', () => {

  // ==========================================
  // 1. THEME SWITCHER LOGIC
  // ==========================================
  const themeControl = document.getElementById('theme-control');
  const themeIndicator = document.getElementById('theme-slide');
  const themeBtns = {
    dark: document.getElementById('theme-btn-dark'),
    light: document.getElementById('theme-btn-light'),
    cyber: document.getElementById('theme-btn-cyber')
  };

  const getSavedTheme = () => {
    return localStorage.getItem('portfolio-theme') || 'dark';
  };

  const setTheme = (theme) => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('portfolio-theme', theme);
    
    // Deactivate all buttons
    Object.values(themeBtns).forEach(btn => btn.classList.remove('active'));
    
    // Position indicator and activate active button
    if (theme === 'dark') {
      themeBtns.dark.classList.add('active');
      themeIndicator.style.transform = 'translateX(0px)';
    } else if (theme === 'light') {
      themeBtns.light.classList.add('active');
      themeIndicator.style.transform = 'translateX(36px)';
    } else if (theme === 'cyberpunk') {
      themeBtns.cyber.classList.add('active');
      themeIndicator.style.transform = 'translateX(72px)';
    }
  };

  // Set initial theme
  const initialTheme = getSavedTheme();
  setTheme(initialTheme === 'cyberpunk' ? 'cyberpunk' : initialTheme);

  // Click listeners for theme togglers
  themeBtns.dark.addEventListener('click', () => setTheme('dark'));
  themeBtns.light.addEventListener('click', () => setTheme('light'));
  themeBtns.cyber.addEventListener('click', () => setTheme('cyberpunk'));


  // ==========================================
  // 2. HERO TYPING EFFECT
  // ==========================================
  const typingElement = document.getElementById('typing-element');
  const phrases = [
    'AIML Engineer',
    'Computer Vision Specialist',
    'Machine Learning Freelancer',
    'Reinforcement Learning Specialist'
  ];
  let phraseIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  let typeSpeed = 100;

  const handleTyping = () => {
    const currentPhrase = phrases[phraseIndex];
    
    if (isDeleting) {
      typingElement.textContent = currentPhrase.substring(0, charIndex - 1);
      charIndex--;
      typeSpeed = 40; // delete speed is faster
    } else {
      typingElement.textContent = currentPhrase.substring(0, charIndex + 1);
      charIndex++;
      typeSpeed = 120; // typing speed
    }

    // Finished typing current phrase
    if (!isDeleting && charIndex === currentPhrase.length) {
      isDeleting = true;
      typeSpeed = 1500; // delay at completion
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      phraseIndex = (phraseIndex + 1) % phrases.length;
      typeSpeed = 400; // delay before typing next
    }

    setTimeout(handleTyping, typeSpeed);
  };

  // Kickstart typing
  setTimeout(handleTyping, 1000);


  // ==========================================
  // 3. NAVIGATION SCROLL TRACKING
  // ==========================================
  const header = document.getElementById('header-nav');
  const navItems = document.querySelectorAll('.nav-item');
  const sections = document.querySelectorAll('section');

  const onScroll = () => {
    const scrollPos = window.scrollY;

    // Header scroll background toggle
    if (scrollPos > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }

    // Active navigation links scroll spy
    let activeId = '';
    sections.forEach(section => {
      const sectionTop = section.offsetTop - 120;
      const sectionHeight = section.offsetHeight;
      if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
        activeId = section.getAttribute('id');
      }
    });

    if (activeId) {
      navItems.forEach(item => {
        item.classList.remove('active');
        if (item.getAttribute('href') === `#${activeId}`) {
          item.classList.add('active');
        }
      });
    }
  };

  window.addEventListener('scroll', onScroll);
  onScroll(); // initial trigger


  // ==========================================
  // 4. SKILLS IN-VIEW ANIMATION
  // ==========================================
  const skillBars = document.querySelectorAll('.skill-bar-fill');
  
  const animateSkills = (entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const bar = entry.target;
        const progress = bar.getAttribute('data-progress');
        bar.style.width = progress;
        // Unobserve once animated
        observer.unobserve(bar);
      }
    });
  };

  const skillObserver = new IntersectionObserver(animateSkills, {
    root: null,
    threshold: 0.15,
    rootMargin: '0px 0px -50px 0px'
  });

  skillBars.forEach(bar => skillObserver.observe(bar));


  // ==========================================
  // 5. INTERACTIVE TIMELINE FILTERING
  // ==========================================
  const tlFilterButtons = document.querySelectorAll('#timeline-filters .filter-btn');
  const tlItems = document.querySelectorAll('.timeline-item');

  tlFilterButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      // Toggle active states
      tlFilterButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filterVal = btn.getAttribute('data-filter');

      tlItems.forEach(item => {
        const itemCategory = item.getAttribute('data-category');
        
        if (filterVal === 'all' || itemCategory === filterVal) {
          item.classList.remove('hidden');
        } else {
          item.classList.add('hidden');
        }
      });
    });
  });


  // ==========================================
  // 6. PROJECTS GRID FILTERING
  // ==========================================
  const projFilterButtons = document.querySelectorAll('#project-filters .filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  projFilterButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      // Toggle active states
      projFilterButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filterVal = btn.getAttribute('data-filter');

      projectCards.forEach(card => {
        const cardCategory = card.getAttribute('data-category');

        if (filterVal === 'all' || cardCategory === filterVal) {
          card.classList.remove('hidden');
        } else {
          card.classList.add('hidden');
        }
      });
    });
  });


  // ==========================================
  // 7. PROJECT DETAILS MODAL DIALOGS
  // ==========================================
  const projectDetails = {
    '1': {
      title: 'Real-Time Yoga Pose Detection',
      category: 'Computer Vision',
      stack: 'MediaPipe BlazePose, WebAssembly, JavaScript, Python, OpenCV, Streamlit',
      description: 'A real-time yoga pose detection and posture correction web application powered by MediaPipe BlazePose (33 body landmarks) and trigonometric joint-angle analysis. Classifies Mountain, Tree, and Cobra poses across live webcam streams, uploaded photos/videos, and 1-click samples while delivering live joint telemetry and posture alignment tips directly in the browser.',
      img: 'assets/yoga-pose.jpg',
      demo: 'https://vicky-verma-aiml.github.io/YOGA-Pose-detection/',
      github: 'https://github.com/Vicky-Verma-AIML/YOGA-Pose-detection'
    },
    '2': {
      title: 'Heart Disease Prediction Model',
      category: 'Machine Learning',
      stack: 'Python, Streamlit, Scikit-learn, NumPy, Pandas',
      description: 'An interactive Streamlit web application and clinical decision-support classifier predicting cardiovascular disease risk from diagnostic patient metrics. Implements mean imputation, IQR outlier filtering, StandardScaler normalization, and a custom L2-regularized Logistic Regression model built from scratch in NumPy.',
      img: 'assets/heart-disease.jpg',
      demo: 'https://vicky-heart-disease-prediction.streamlit.app/',
      github: 'https://github.com/Vicky-Verma-AIML/heart-disease-prediction'
    },
    '3': {
      title: 'IoT Speed Breaker Detection System',
      category: 'IoT & Signals',
      stack: 'Kotlin Android, Leaflet.js, Web IMU API, Python, Flask',
      description: 'An end-to-end 3-stage smartphone IoT road safety system: (1) collect tri-axial accelerometer, gyroscope, and GPS telemetry while driving via Android/Web IMU; (2) upload collected CSV logs to detect anomalies via rolling-window Z-score normalization and plot all speed breakers on an interactive Leaflet GPS map; and (3) trigger advance driver proximity alerts (banner, audio chime, voice, and notification) before reaching upcoming mapped speed breakers.',
      img: 'assets/project3.png',
      demo: 'https://vicky-verma-aiml.github.io/iot-speed-breaker-detection/',
      github: 'https://github.com/Vicky-Verma-AIML/iot-speed-breaker-detection'
    },
    '4': {
      title: 'CV-RL Traffic Control Agent',
      category: 'Reinforcement Learning',
      stack: 'YOLOv8, BYTETracker, MediaPipe COCO, PyTorch, SAC/PPO/DQN',
      description: 'An intelligent traffic signal control system validated on Ahmedabad AMC intersection footage (UDGAM 2026 Runner-Up & MIT IPS 2026 Best Deeptech Startup). Combines YOLOv8 + BYTETracker Webster baseline extraction with a live browser COCO vehicle detector (photo/video/webcam) that dynamically updates Red/Green timings per phase and syncs with DQN, D3QN, PPO, and SAC RL policies (+38% throughput, -44% wait time).',
      img: 'assets/traffic-rl.jpg',
      demo: 'https://vicky-verma-aiml.github.io/cv-rl-traffic-control-agent/',
      github: 'https://github.com/Vicky-Verma-AIML/cv-rl-traffic-control-agent'
    }
  };

  const modal = document.getElementById('project-details-modal');
  const modalCloseBtn = document.getElementById('modal-close-btn');
  const modalImg = document.getElementById('modal-project-img');
  const modalTitle = document.getElementById('modal-project-title');
  const modalCategory = document.getElementById('modal-project-category');
  const modalStack = document.getElementById('modal-project-stack');
  const modalDesc = document.getElementById('modal-project-desc');
  const modalDemo = document.getElementById('modal-link-demo');
  const modalGithub = document.getElementById('modal-link-github');

  const openModal = (id) => {
    const data = projectDetails[id];
    if (!data) return;

    modalImg.src = data.img;
    modalImg.alt = data.title;
    modalTitle.textContent = data.title;
    modalCategory.textContent = data.category;
    modalStack.textContent = data.stack;
    modalDesc.textContent = data.description;
    if (data.demo && data.demo !== '#') {
      modalDemo.href = data.demo;
      modalDemo.style.display = '';
    } else {
      modalDemo.removeAttribute('href');
      modalDemo.style.display = 'none';
    }
    modalGithub.href = data.github;

    modal.classList.add('open');
    document.body.style.overflow = 'hidden'; // lock scroll
  };

  const closeModal = () => {
    modal.classList.remove('open');
    document.body.style.overflow = ''; // unlock scroll
  };

  // Event delegation or direct listeners on all cards
  // Re-fetch projectCards in case grid is updated
  const attachProjectCardListeners = () => {
    const cards = document.querySelectorAll('.project-card');
    cards.forEach(card => {
      // Avoid duplicate listeners by replacing node or cloning, but simple click replacement works
      card.onclick = () => {
        const id = card.getAttribute('data-project-id');
        openModal(id);
      };
    });
  };
  attachProjectCardListeners();

  modalCloseBtn.addEventListener('click', closeModal);
  
  // Close modal clicking outside content
  modal.addEventListener('click', (e) => {
    if (e.target === modal) {
      closeModal();
    }
  });

  // Close modal with Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('open')) {
      closeModal();
    }
  });


  // ==========================================
  // 8. CONTACT FORM VALIDATION & SUBMISSION
  // ==========================================
  const form = document.getElementById('portfolio-contact-form');
  const inputs = {
    name: document.getElementById('contact-name'),
    email: document.getElementById('contact-email'),
    message: document.getElementById('contact-message')
  };
  const submitBtn = document.getElementById('btn-submit-contact');
  const formSpinner = document.getElementById('form-spinner');
  const formBtnText = document.getElementById('form-btn-text');
  const successScreen = document.getElementById('form-success-screen');

  const validateInput = (input, rules) => {
    let isValid = true;
    const value = input.value.trim();

    if (rules.required && value === '') {
      isValid = false;
    }
    if (rules.minLength && value.length < rules.minLength) {
      isValid = false;
    }
    if (rules.isEmail) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      isValid = emailRegex.test(value);
    }

    if (isValid) {
      input.classList.remove('is-invalid');
      input.classList.add('is-valid');
    } else {
      input.classList.remove('is-valid');
      input.classList.add('is-invalid');
    }

    return isValid;
  };

  // Attach real-time validation listeners
  inputs.name.addEventListener('input', () => {
    validateInput(inputs.name, { required: true, minLength: 2 });
  });

  inputs.email.addEventListener('input', () => {
    validateInput(inputs.email, { required: true, isEmail: true });
  });

  inputs.message.addEventListener('input', () => {
    validateInput(inputs.message, { required: true, minLength: 10 });
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    // Trigger validation on all fields
    const isNameValid = validateInput(inputs.name, { required: true, minLength: 2 });
    const isEmailValid = validateInput(inputs.email, { required: true, isEmail: true });
    const isMsgValid = validateInput(inputs.message, { required: true, minLength: 10 });

    if (isNameValid && isEmailValid && isMsgValid) {
      // Simulate form submission
      submitBtn.disabled = true;
      submitBtn.classList.add('loading');
      formSpinner.style.display = 'block';
      formBtnText.textContent = 'Sending...';

      setTimeout(() => {
        // Show success animation overlay
        form.style.display = 'none';
        successScreen.style.display = 'flex';
      }, 2000);
    }
  });


  // ==========================================
  // 9. SCROLL PROGRESS & BACK TO TOP BUTTON
  // ==========================================
  const scrollToTopBtn = document.getElementById('scroll-to-top-btn');
  const progressPath = document.querySelector('#scroll-to-top-btn svg path');
  const pathLength = progressPath.getTotalLength();

  // Initialize progress path dash properties
  progressPath.style.strokeDasharray = `${pathLength} ${pathLength}`;
  progressPath.style.strokeDashoffset = pathLength;
  
  const updateScrollProgress = () => {
    const scrollPos = window.scrollY;
    const windowHeight = document.documentElement.scrollHeight - window.innerHeight;
    
    // Toggle active visibility class
    if (scrollPos > 400) {
      scrollToTopBtn.classList.add('active');
    } else {
      scrollToTopBtn.classList.remove('active');
    }

    // Update circular progress outline SVG dash offset
    if (windowHeight > 0) {
      const scrollFraction = scrollPos / windowHeight;
      const drawLength = pathLength * scrollFraction;
      progressPath.style.strokeDashoffset = pathLength - drawLength;
    }
  };

  scrollToTopBtn.addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });

  window.addEventListener('scroll', updateScrollProgress);
  updateScrollProgress(); // initial execution
});
