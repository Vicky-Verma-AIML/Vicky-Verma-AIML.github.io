document.addEventListener("DOMContentLoaded", () => {
  // 1. Clean Dark / Light Theme Switcher
  const themeBtn = document.getElementById("theme-toggle");
  const themeLbl = document.getElementById("theme-label");

  function applyTheme(mode) {
    document.documentElement.setAttribute("data-theme", mode);
    localStorage.setItem("portfolio-theme", mode);
    themeLbl.textContent = mode === "dark" ? "Light" : "Dark";
  }

  const saved = localStorage.getItem("portfolio-theme");
  applyTheme(saved === "light" ? "light" : "dark");

  themeBtn.addEventListener("click", () => {
    const current = document.documentElement.getAttribute("data-theme");
    applyTheme(current === "dark" ? "light" : "dark");
  });

  // 2. Active Nav Scroll Spy
  const navItems = document.querySelectorAll(".nav-item");
  const sections = document.querySelectorAll("main section[id]");
  window.addEventListener("scroll", () => {
    let activeId = "";
    const pos = window.scrollY + 140;
    sections.forEach((sec) => {
      if (pos >= sec.offsetTop && pos < sec.offsetTop + sec.offsetHeight) {
        activeId = sec.id;
      }
    });
    if (activeId) {
      navItems.forEach((item) => {
        item.classList.toggle("active", item.getAttribute("href") === `#${activeId}`);
      });
    }
  });

  // 3. Domain Filter
  const filterBtns = document.querySelectorAll("#project-filters .filter-btn");
  const projectCards = document.querySelectorAll(".project-card");
  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      const target = btn.dataset.filter;
      projectCards.forEach((card) => {
        card.classList.toggle("hidden", target !== "all" && card.dataset.category !== target);
      });
    });
  });

  // 4. Architecture Details Modal
  const projectDetails = {
    "1": {
      title: "Real-Time Yoga Pose Detection & AI Voice Coach",
      category: "Computer Vision",
      stack: "MediaPipe BlazePose (WASM), Web Speech API, JavaScript, Python, OpenCV, Streamlit",
      description:
        "Real-time 33-landmark pose estimation system supporting live webcam streams, uploaded videos/photos, and built-in samples. Uses lower-body visibility checks and prone-vs-upright orientation geometry to avoid webcam false positives, scores alignment from 0-100% across Mountain, Tree, and Cobra poses, and includes a Web Speech Voice Coach with a strict 5-second continuous hold timer at >=95% accuracy.",
      img: "assets/yoga-pose.jpg",
      demo: "https://vicky-verma-aiml.github.io/YOGA-Pose-detection/",
      github: "https://github.com/Vicky-Verma-AIML/YOGA-Pose-detection",
    },
    "2": {
      title: "Heart Disease Risk Prediction App",
      category: "Applied Machine Learning",
      stack: "Python, NumPy, Scikit-learn, Pandas, Streamlit",
      description:
        "Clinical binary risk classifier trained on the UCI Cleveland Heart Disease dataset (~85% accuracy). Combines IQR outlier handling, missing-value imputation, StandardScaler preprocessing, and a custom L2-regularized Logistic Regression model built from scratch in NumPy, deployed live on Streamlit Community Cloud.",
      img: "assets/heart-disease.jpg",
      demo: "https://vicky-heart-disease-prediction.streamlit.app/",
      github: "https://github.com/Vicky-Verma-AIML/heart-disease-prediction",
    },
    "3": {
      title: "IoT Speed Breaker Detection & Driver Alert System",
      category: "IoT Telemetry & Signal Processing",
      stack: "Kotlin Android, SQLite, Flask, Leaflet.js, Web IMU API, Python",
      description:
        "End-to-end 3-stage smartphone IoT safety system: (1) records tri-axial accelerometer, gyroscope, and GPS logs via native Kotlin Foreground Service or browser Web IMU; (2) isolates road anomalies via rolling Z-score (3.3), amplitude (4.0 m/s2), speed gating, and gyro turn rejection on 4,023-sample real Ahmedabad G-Meter logs; and (3) warns drivers in advance via Haversine GPS proximity alerts (chime, voice, notification, route replay).",
      img: "assets/project3.png",
      demo: "https://vicky-verma-aiml.github.io/iot-speed-breaker-detection/",
      github: "https://github.com/Vicky-Verma-AIML/iot-speed-breaker-detection",
    },
    "4": {
      title: "CV-RL Intelligent Traffic Control Agent (4-Phase N->S->E->W)",
      category: "Reinforcement Learning & Computer Vision",
      stack: "YOLOv8, BYTETracker, MediaPipe COCO, Gymnasium, PyTorch/SB3, In-Browser Neural RL",
      description:
        "Two-stage intersection control suite recognized as Best Deeptech Startup (MIT IPS 2026) and UDGAM 2026 Runner-Up (IITRAM Ahmedabad). Phase 1 runs YOLOv8+BYTETracker / browser COCO detection across 4 independent approach feeds (North, South, East, West) to extract flow & Webster phase splits; Phase 2 trains DQN, D3QN, PPO, and SAC neural RL agents in a closed-loop 4-phase simulator and benchmarks them fairly on identical arrival traces (-21% to -45% wait time vs Webster Fixed-Time).",
      img: "assets/traffic-rl.jpg",
      demo: "https://vicky-verma-aiml.github.io/cv-rl-traffic-control-agent/",
      github: "https://github.com/Vicky-Verma-AIML/cv-rl-traffic-control-agent",
    },
  };

  const modal = document.getElementById("project-details-modal");
  const modalCloseBtn = document.getElementById("modal-close-btn");
  const openModal = (id) => {
    const data = projectDetails[id];
    if (!data) return;
    document.getElementById("modal-project-img").src = data.img;
    document.getElementById("modal-project-img").alt = data.title;
    document.getElementById("modal-project-category").textContent = data.category;
    document.getElementById("modal-project-title").textContent = data.title;
    document.getElementById("modal-project-stack").textContent = data.stack;
    document.getElementById("modal-project-desc").textContent = data.description;
    document.getElementById("modal-link-demo").href = data.demo;
    document.getElementById("modal-link-github").href = data.github;
    modal.classList.add("open");
    document.body.style.overflow = "hidden";
  };

  const closeModal = () => {
    modal.classList.remove("open");
    document.body.style.overflow = "";
  };

  document.querySelectorAll(".details-btn").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      openModal(btn.dataset.projectId);
    });
  });

  modalCloseBtn.addEventListener("click", closeModal);
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal.classList.contains("open")) closeModal();
  });

  // 5. Copy Email & Mailto Draft Form
  const copyBtn = document.getElementById("copy-email-btn");
  copyBtn.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText("vermavicky8363328@gmail.com");
      copyBtn.textContent = "Copied!";
      setTimeout(() => { copyBtn.textContent = "Copy Email"; }, 2000);
    } catch (_) {
      copyBtn.textContent = "vermavicky8363328@gmail.com";
    }
  });

  const form = document.getElementById("portfolio-contact-form");
  const feedback = document.getElementById("form-feedback");
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("contact-name").value.trim();
    const email = document.getElementById("contact-email").value.trim();
    const msg = document.getElementById("contact-message").value.trim();
    const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
    const body = encodeURIComponent(`From: ${name} (${email})\n\n${msg}`);
    window.location.href = `mailto:vermavicky8363328@gmail.com?subject=${subject}&body=${body}`;
    feedback.textContent = "Opening your email client to send directly to vermavicky8363328@gmail.com.";
  });
});
