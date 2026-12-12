/* ==========================================================================
   NEXTGEN INNOV8 — Modular Vanilla JavaScript Application
   No frameworks, no TypeScript, no external libraries.
   ========================================================================== */

(() => {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ------------------------------------------------------------------------
     1. VERIFIED INSTITUTION DATA
     ------------------------------------------------------------------------ */
  const ABOUT_AREAS = {
    electronics: {
      title: 'Electronics Foundations',
      description:
        'Hands-on exploration of circuit boards, resistors, sensors, microcontrollers, and core electronic components to understand how hardware systems think and respond.',
    },
    iot: {
      title: 'Internet of Things (IoT)',
      description:
        'Building smart devices, connected sensor hubs, wireless communication links, and IoT networks that bridge physical environments with real-time monitoring.',
    },
    robotics: {
      title: 'Robotics & Automation',
      description:
        'Designing robotic arms, automation mechanisms, motors, sensor arrays, and intelligent machines that sense, compute, and actuate with precision.',
    },
    ai: {
      title: 'Artificial Intelligence',
      description:
        'Exploring AI neural networks, foundational machine learning concepts, intelligent automation logic, and applied digital intelligence for modern engineering.',
    },
  };

  const PROGRAMS_DATA = {
    electronics: {
      kicker: 'Program 01 · Hardware Foundations',
      title: 'Electronics',
      image: '/src/assets/images/showcase_electronics_pcb_1797041336095.jpg',
      summary:
        'Build a strong practical command of electronic circuitry—from passive components and breadboard prototyping to microcontroller interfacing and circuit board architecture.',
      modules: [
        'Circuit boards, schematic interpretation, and power regulation',
        'Resistors, capacitors, diodes, transistors, and signal conditioning',
        'Analog and digital sensors with calibration techniques',
        'Microcontroller architecture, GPIO pins, PWM, and serial protocols',
      ],
    },
    iot: {
      kicker: 'Program 02 · Connected Systems',
      title: 'Internet of Things (IoT)',
      image: '/src/assets/images/showcase_iot_devices_1797041335907.jpg',
      summary:
        'Learn how smart devices capture environmental telemetry and exchange data reliably across wireless communication channels and connected IoT networks.',
      modules: [
        'Smart device hardware nodes and low-power edge controllers',
        'Connected sensor networks for temperature, motion, and environmental data',
        'Wireless communication concepts (Wi-Fi, BLE, and lightweight telemetry)',
        'End-to-end IoT network architecture and remote monitoring dashboards',
      ],
    },
    robotics: {
      kicker: 'Program 03 · Autonomous Motion',
      title: 'Robotics',
      image: '/src/assets/images/showcase_robotics_arm_1797041336081.jpg',
      summary:
        'Combine mechanical actuation, motor drivers, feedback sensors, and embedded control logic to engineer responsive robotic arms and automated systems.',
      modules: [
        'Articulated robotic arms, joints, grippers, and kinematic fundamentals',
        'DC motors, servo actuators, stepper control, and H-bridge drivers',
        'Ultrasonic, infrared, and optical feedback sensor integration',
        'Closed-loop automation systems and intelligent machine behaviors',
      ],
    },
    ai: {
      kicker: 'Program 04 · Digital Intelligence',
      title: 'Artificial Intelligence',
      image: '/src/assets/images/showcase_ai_edge_compute_1797041335977.jpg',
      summary:
        'Demystify artificial intelligence by exploring neural network structures, core machine learning workflows, and how digital intelligence enhances hardware automation.',
      modules: [
        'AI neural network concepts: layers, weights, and inference pipelines',
        'Supervised and pattern-recognition machine learning foundations',
        'Intelligent automation combining sensor inputs with decision logic',
        'Practical digital intelligence applications for college student projects',
      ],
    },
  };

  const SHOWCASE_PROJECTS = [
    {
      id: 'demo-robotic-arm',
      category: 'robotics',
      categoryLabel: 'Robotics',
      title: '6-Axis Robotic Arm Kinematics',
      technology: 'Servo Actuators · Microcontroller · Inverse Kinematics',
      image: '/src/assets/images/showcase_robotics_arm_1797041336081.jpg',
      description:
        'Sample demonstration illustrating multi-joint servo coordination, gripper actuation, and repeatable pick-and-place motion sequences for lab training.',
      highlights: [
        'Demonstrates multi-axis joint coordination and PWM servo timing',
        'Teaches torque budgeting, mechanical linkage alignment, and homing logic',
        'Ideal student capstone prototype for introductory robotics workshops',
      ],
    },
    {
      id: 'demo-circuit-pcb',
      category: 'electronics',
      categoryLabel: 'Electronics',
      title: 'Precision Signal & Power Regulator PCB',
      technology: 'Printed Circuit Board · Resistors · Voltage Regulation',
      image: '/src/assets/images/showcase_electronics_pcb_1797041336095.jpg',
      description:
        'Sample electronic circuit concept showing clean power distribution, resistor divider networks, and stable microcontroller voltage rails.',
      highlights: [
        'Covers schematic layout, resistor-capacitor filtering, and protection diodes',
        'Demonstrates multi-rail regulation for mixed 3.3V and 5V lab peripherals',
        'Introduces hardware debugging with multimeters and test headers',
      ],
    },
    {
      id: 'demo-arduino-turret',
      category: 'electronics',
      categoryLabel: 'Arduino Project',
      title: 'Ultrasonic Obstacle & Servo Scanner',
      technology: 'Arduino Board · HC-SR04 Sensor · OLED Display',
      image: '/src/assets/images/showcase_arduino_automation_1797041336861.jpg',
      description:
        'Sample Arduino-based project sweeping an ultrasonic distance sensor across a servo arc while rendering live range measurements on an OLED screen.',
      highlights: [
        'Integrates Arduino digital timing with ultrasonic echo pulse calculation',
        'Displays real-time angle and distance telemetry on an I2C OLED module',
        'Provides a clear entry point into embedded C/C++ microcontroller logic',
      ],
    },
    {
      id: 'demo-smart-automation',
      category: 'iot',
      categoryLabel: 'Smart Automation',
      title: 'Smart Classroom Energy Automation',
      technology: 'Relay Modules · Motion Sensors · Automated Control',
      image: '/src/assets/images/showcase_iot_devices_1797041335907.jpg',
      description:
        'Sample smart automation system concept that detects room occupancy and ambient light to manage laboratory lighting and bench power efficiently.',
      highlights: [
        'Combines PIR occupancy sensing with ambient light threshold logic',
        'Uses opto-isolated relays for safe low-voltage switching demonstrations',
        'Reduces idle lab power draw through rule-based automated scheduling',
      ],
    },
    {
      id: 'demo-sensor-array',
      category: 'electronics',
      categoryLabel: 'Sensor Application',
      title: 'Environmental Telemetry Sensor Array',
      technology: 'Multi-Sensor Array · Analog ADC · Signal Calibration',
      image: '/assets/sensor-node-diagram.svg',
      description:
        'Sample sensor-based application capturing temperature, humidity, and air-quality readings with noise filtering and threshold alerts.',
      highlights: [
        'Demonstrates analog-to-digital conversion and sensor calibration curves',
        'Applies moving-average smoothing to reduce electrical noise',
        'Shows how environmental monitoring nodes feed downstream automation',
      ],
    },
    {
      id: 'demo-iot-gateway',
      category: 'iot',
      categoryLabel: 'IoT Demonstration',
      title: 'Wireless Multi-Node IoT Gateway',
      technology: 'Connected Sensors · Wireless Telemetry · IoT Network',
      image: '/src/assets/images/showcase_iot_devices_1797041335907.jpg',
      description:
        'Sample IoT device demonstration connecting distributed wireless sensor nodes to a central gateway for structured packet telemetry.',
      highlights: [
        'Explains node-to-gateway pairing and lightweight JSON payload framing',
        'Covers wireless packet intervals and battery-aware sleep cycles',
        'Prepares students for building scalable connected hardware systems',
      ],
    },
    {
      id: 'demo-ai-vision',
      category: 'ai',
      categoryLabel: 'AI-Powered Concept',
      title: 'Edge Vision Object Classifier Concept',
      technology: 'Neural Network Inference · Edge Compute · Automation Logic',
      image: '/src/assets/images/showcase_ai_edge_compute_1797041335977.jpg',
      description:
        'Sample AI-powered project concept illustrating how lightweight neural networks classify components on a lab bench to trigger sorting actions.',
      highlights: [
        'Demonstrates dataset labeling, model training concepts, and edge inference',
        'Connects classification confidence outputs to robotic actuator triggers',
        'Highlights practical synergy between AI software and physical robotics',
      ],
    },
  ];

  const STORAGE_KEY = 'nextgen_innov8_projects_v1';
  const CHAT_SESSION_KEY = 'nextgen_innov8_ai_history_v1';

  const DEFAULT_DASHBOARD_PROJECTS = [
    {
      id: 'pm-101',
      title: 'Sample: 6-Axis Robotic Arm Calibration',
      technology: 'Robotics · Servo Actuators & Kinematics',
      status: 'In Progress',
      priority: 'High',
      member: 'Nagarjuna',
      deadline: '2026-12-28',
    },
    {
      id: 'pm-102',
      title: 'Sample: Arduino Ultrasonic Scanner Kit',
      technology: 'Electronics · Arduino & HC-SR04',
      status: 'Completed',
      priority: 'Medium',
      member: 'Harsha Vardhan',
      deadline: '2026-12-18',
    },
    {
      id: 'pm-103',
      title: 'Sample: Smart Campus IoT Telemetry Node',
      technology: 'IoT · Wireless Sensors & Gateway',
      status: 'Pending',
      priority: 'High',
      member: 'Harinath',
      deadline: '2027-01-12',
    },
    {
      id: 'pm-104',
      title: 'Sample: Edge AI Visual Sorting Concept',
      technology: 'Artificial Intelligence · Neural Classifier',
      status: 'In Progress',
      priority: 'Medium',
      member: 'Susmitha',
      deadline: '2027-01-20',
    },
  ];

  /* ------------------------------------------------------------------------
     2. NAVIGATION, SCROLL SPY & MOBILE DRAWER
     ------------------------------------------------------------------------ */
  const headerEl = document.getElementById('navbar');
  const mobileToggleBtn = document.getElementById('mobile-menu-toggle');
  const mobileDrawer = document.getElementById('mobile-nav-drawer');
  const navLinks = Array.from(document.querySelectorAll('.nav-link'));
  const mobileNavLinks = Array.from(document.querySelectorAll('.mobile-nav-link, .mobile-drawer-cta'));

  function setMobileMenu(open) {
    if (!mobileToggleBtn || !mobileDrawer) return;
    mobileToggleBtn.setAttribute('aria-expanded', String(open));
    mobileDrawer.hidden = !open;
  }

  if (mobileToggleBtn && mobileDrawer) {
    mobileToggleBtn.addEventListener('click', () => {
      const isOpen = mobileToggleBtn.getAttribute('aria-expanded') === 'true';
      setMobileMenu(!isOpen);
    });

    mobileNavLinks.forEach((link) => {
      link.addEventListener('click', () => setMobileMenu(false));
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        setMobileMenu(false);
      }
    });
  }

  window.addEventListener(
    'scroll',
    () => {
      if (!headerEl) return;
      headerEl.classList.toggle('scrolled', window.scrollY > 24);
    },
    { passive: true }
  );

  // Active nav highlight based on visible section
  const sections = Array.from(document.querySelectorAll('main section[id]'));
  if ('IntersectionObserver' in window && sections.length) {
    const navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute('id');
            navLinks.forEach((link) => {
              const matches = link.getAttribute('href') === `#${id}`;
              link.classList.toggle('active', matches);
            });
          }
        });
      },
      { rootMargin: '-38% 0px -52% 0px' }
    );
    sections.forEach((sec) => navObserver.observe(sec));
  }

  /* ------------------------------------------------------------------------
     3. CUSTOM DESKTOP CURSOR & HERO 3D TILT
     ------------------------------------------------------------------------ */
  const cursorDot = document.getElementById('custom-cursor');
  const cursorRing = document.getElementById('custom-cursor-ring');
  const isFinePointer = window.matchMedia('(pointer: fine) and (hover: hover)').matches;

  if (isFinePointer && !prefersReducedMotion && cursorDot && cursorRing) {
    let mouseX = -100;
    let mouseY = -100;
    let ringX = -100;
    let ringY = -100;

    document.addEventListener('mousemove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      document.body.classList.add('cursor-active');
      cursorDot.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`;

      const interactive = e.target.closest('a, button, input, select, textarea, .program-card, .showcase-card');
      document.body.classList.toggle('cursor-hover', Boolean(interactive));
    });

    document.addEventListener('mouseleave', () => {
      document.body.classList.remove('cursor-active');
    });

    const animateCursorRing = () => {
      ringX += (mouseX - ringX) * 0.18;
      ringY += (mouseY - ringY) * 0.18;
      cursorRing.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`;
      requestAnimationFrame(animateCursorRing);
    };
    requestAnimationFrame(animateCursorRing);
  }

  // Subtle 3D tilt on hero visual frame
  const heroTiltCard = document.getElementById('hero-tilt-card');
  if (isFinePointer && !prefersReducedMotion && heroTiltCard) {
    heroTiltCard.addEventListener('mousemove', (e) => {
      const rect = heroTiltCard.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      heroTiltCard.style.transform = `rotateY(${x * 6}deg) rotateX(${-y * 6}deg)`;
    });
    heroTiltCard.addEventListener('mouseleave', () => {
      heroTiltCard.style.transform = 'rotateY(0deg) rotateX(0deg)';
    });
  }

  /* ------------------------------------------------------------------------
     4. HERO AI NETWORK & PARTICLE CANVAS
     ------------------------------------------------------------------------ */
  const canvas = document.getElementById('hero-network-canvas');
  if (canvas && canvas.getContext) {
    const ctx = canvas.getContext('2d');
    let width = 0;
    let height = 0;
    let nodes = [];
    const pointer = { x: null, y: null };

    const initNodes = () => {
      width = canvas.width = canvas.offsetWidth || window.innerWidth;
      height = canvas.height = canvas.offsetHeight || 640;
      const count = width < 768 ? 26 : 48;
      nodes = Array.from({ length: count }, (_, idx) => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.45,
        vy: (Math.random() - 0.5) * 0.45,
        radius: 1.6 + (idx % 3) * 0.7,
        color: idx % 3 === 0 ? 'rgba(0, 229, 255, 0.78)' : idx % 3 === 1 ? 'rgba(59, 130, 246, 0.72)' : 'rgba(139, 92, 246, 0.72)',
      }));
    };

    const drawNetwork = () => {
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        if (!prefersReducedMotion) {
          a.x += a.vx;
          a.y += a.vy;
          if (a.x < 0 || a.x > width) a.vx *= -1;
          if (a.y < 0 || a.y > height) a.vy *= -1;

          if (pointer.x !== null && pointer.y !== null) {
            const dx = pointer.x - a.x;
            const dy = pointer.y - a.y;
            const dist = Math.hypot(dx, dy);
            if (dist > 10 && dist < 150) {
              a.x += dx * 0.004;
              a.y += dy * 0.004;
            }
          }
        }

        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const dist = Math.hypot(a.x - b.x, a.y - b.y);
          if (dist < 135) {
            const alpha = (1 - dist / 135) * 0.28;
            ctx.strokeStyle = `rgba(0, 229, 255, ${alpha.toFixed(3)})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }

        ctx.fillStyle = a.color;
        ctx.beginPath();
        ctx.arc(a.x, a.y, a.radius, 0, Math.PI * 2);
        ctx.fill();
      }

      if (!prefersReducedMotion) {
        requestAnimationFrame(drawNetwork);
      }
    };

    initNodes();
    drawNetwork();

    window.addEventListener('resize', () => {
      initNodes();
      if (prefersReducedMotion) drawNetwork();
    });

    const heroSection = document.getElementById('home');
    if (heroSection && !prefersReducedMotion) {
      heroSection.addEventListener('mousemove', (e) => {
        const rect = heroSection.getBoundingClientRect();
        pointer.x = e.clientX - rect.left;
        pointer.y = e.clientY - rect.top;
      });
      heroSection.addEventListener('mouseleave', () => {
        pointer.x = null;
        pointer.y = null;
      });
    }
  }

  /* ------------------------------------------------------------------------
     5. SCROLL REVEAL & ANIMATED COUNTERS
     ------------------------------------------------------------------------ */
  const revealEls = Array.from(document.querySelectorAll('.reveal-up'));
  if ('IntersectionObserver' in window && !prefersReducedMotion) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    revealEls.forEach((el) => revealObserver.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  }

  const counterEls = Array.from(document.querySelectorAll('[data-counter]'));
  const animateCounter = (el) => {
    const target = Number(el.getAttribute('data-counter')) || 0;
    const suffix = el.getAttribute('data-suffix') || '';
    if (prefersReducedMotion) {
      el.textContent = `${target}${suffix}`;
      return;
    }
    const duration = 900;
    const start = performance.now();
    const step = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = `${Math.round(eased * target)}${suffix}`;
      if (progress < 1) {
        requestAnimationFrame(step);
      }
    };
    requestAnimationFrame(step);
  };

  if ('IntersectionObserver' in window && counterEls.length) {
    const counterObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateCounter(entry.target);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.4 }
    );
    counterEls.forEach((el) => counterObserver.observe(el));
  } else {
    counterEls.forEach(animateCounter);
  }

  /* ------------------------------------------------------------------------
     6. ABOUT SECTION TRAINING AREA TABS
     ------------------------------------------------------------------------ */
  const areaTabs = Array.from(document.querySelectorAll('.area-tab'));
  const areaTitleEl = document.getElementById('about-area-title');
  const areaDescEl = document.getElementById('about-area-desc');

  areaTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const key = tab.getAttribute('data-area');
      const info = ABOUT_AREAS[key];
      if (!info || !areaTitleEl || !areaDescEl) return;

      areaTabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle('active', active);
        t.setAttribute('aria-selected', String(active));
      });

      areaTitleEl.textContent = info.title;
      areaDescEl.textContent = info.description;
    });
  });

  /* ------------------------------------------------------------------------
     7. SHARED DETAIL MODAL (PROGRAMS & SHOWCASE PROJECTS)
     ------------------------------------------------------------------------ */
  const detailModal = document.getElementById('detail-modal');
  const detailModalKicker = document.getElementById('detail-modal-kicker');
  const detailModalTitle = document.getElementById('detail-modal-title');
  const detailModalBody = document.getElementById('detail-modal-body');
  const closeDetailModalBtn = document.getElementById('close-detail-modal');

  function closeDetailModal() {
    if (!detailModal) return;
    detailModal.hidden = true;
    document.body.style.overflow = '';
  }

  function openDetailModal({ kicker, title, image, description, listTitle, items, primaryAction }) {
    if (!detailModal || !detailModalKicker || !detailModalTitle || !detailModalBody) return;
    detailModalKicker.textContent = kicker;
    detailModalTitle.textContent = title;
    detailModalBody.innerHTML = '';

    if (image) {
      const img = document.createElement('img');
      img.src = image;
      img.alt = title;
      img.className = 'modal-detail-image';
      img.referrerPolicy = 'no-referrer';
      detailModalBody.appendChild(img);
    }

    const p = document.createElement('p');
    p.textContent = description;
    detailModalBody.appendChild(p);

    if (items && items.length) {
      const heading = document.createElement('strong');
      heading.textContent = listTitle || 'Key Topics Covered';
      heading.style.color = '#f1f5f9';
      detailModalBody.appendChild(heading);

      const ul = document.createElement('ul');
      ul.className = 'modal-list';
      items.forEach((text) => {
        const li = document.createElement('li');
        li.textContent = text;
        ul.appendChild(li);
      });
      detailModalBody.appendChild(ul);
    }

    const footer = document.createElement('div');
    footer.className = 'modal-footer-actions';

    const closeBtn = document.createElement('button');
    closeBtn.type = 'button';
    closeBtn.className = 'btn btn-ghost btn-sm';
    closeBtn.textContent = 'Close';
    closeBtn.addEventListener('click', closeDetailModal);
    footer.appendChild(closeBtn);

    if (primaryAction) {
      const actionBtn = document.createElement('button');
      actionBtn.type = 'button';
      actionBtn.className = 'btn btn-primary btn-sm';
      actionBtn.textContent = primaryAction.label;
      actionBtn.addEventListener('click', () => {
        primaryAction.onClick();
        closeDetailModal();
      });
      footer.appendChild(actionBtn);
    }

    detailModalBody.appendChild(footer);
    detailModal.hidden = false;
    document.body.style.overflow = 'hidden';
  }

  if (closeDetailModalBtn && detailModal) {
    closeDetailModalBtn.addEventListener('click', closeDetailModal);
    detailModal.addEventListener('click', (e) => {
      if (e.target === detailModal) closeDetailModal();
    });
  }

  // Wire Program "Explore More" buttons
  document.querySelectorAll('.program-explore-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-program-id');
      const prog = PROGRAMS_DATA[id];
      if (!prog) return;
      openDetailModal({
        kicker: prog.kicker,
        title: prog.title,
        image: prog.image,
        description: prog.summary,
        listTitle: 'Core Practical Concepts',
        items: prog.modules,
        primaryAction: {
          label: 'Inquire About This Program',
          onClick: () => {
            document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
          },
        },
      });
    });
  });

  /* ------------------------------------------------------------------------
     8. ROBOTICS & ELECTRONICS SHOWCASE RENDERING & FILTERING
     ------------------------------------------------------------------------ */
  const showcaseGrid = document.getElementById('showcase-grid');
  const filterTabs = Array.from(document.querySelectorAll('.filter-tab'));

  function renderShowcase(category = 'all') {
    if (!showcaseGrid) return;
    showcaseGrid.innerHTML = '';

    const items =
      category === 'all'
        ? SHOWCASE_PROJECTS
        : SHOWCASE_PROJECTS.filter((item) => item.category === category);

    items.forEach((item) => {
      const card = document.createElement('article');
      card.className = 'showcase-card';

      const thumb = document.createElement('div');
      thumb.className = 'showcase-thumb media-fallback';
      const img = document.createElement('img');
      img.src = item.image;
      img.alt = `${item.title} — Sample Demo`;
      img.loading = 'lazy';
      img.referrerPolicy = 'no-referrer';
      const scrim = document.createElement('div');
      scrim.className = 'showcase-thumb-scrim';
      scrim.setAttribute('aria-hidden', 'true');
      thumb.appendChild(img);
      thumb.appendChild(scrim);

      const content = document.createElement('div');
      content.className = 'showcase-content';

      const meta = document.createElement('p');
      meta.className = 'showcase-meta';
      meta.textContent = `Sample Demo · ${item.categoryLabel}`;

      const title = document.createElement('h3');
      title.className = 'showcase-title';
      title.textContent = item.title;

      const tech = document.createElement('p');
      tech.className = 'showcase-tech';
      tech.textContent = `Technology: ${item.technology}`;

      const desc = document.createElement('p');
      desc.className = 'showcase-desc';
      desc.textContent = item.description;

      const viewBtn = document.createElement('button');
      viewBtn.type = 'button';
      viewBtn.className = 'btn btn-outline btn-sm';
      viewBtn.textContent = 'View Project';
      viewBtn.addEventListener('click', () => {
        openDetailModal({
          kicker: `Sample Demo · ${item.categoryLabel}`,
          title: item.title,
          image: item.image,
          description: `${item.description} (Note: This is a labelled sample/demo concept for student exploration.)`,
          listTitle: `Technology Used: ${item.technology}`,
          items: item.highlights,
          primaryAction: {
            label: 'Track in Project Dashboard',
            onClick: () => {
              addProjectFromShowcase(item);
              document.getElementById('project-management')?.scrollIntoView({ behavior: 'smooth' });
            },
          },
        });
      });

      content.appendChild(meta);
      content.appendChild(title);
      content.appendChild(tech);
      content.appendChild(desc);
      content.appendChild(viewBtn);

      card.appendChild(thumb);
      card.appendChild(content);
      showcaseGrid.appendChild(card);
    });
  }

  filterTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const filter = tab.getAttribute('data-filter') || 'all';
      filterTabs.forEach((t) => {
        const isActive = t === tab;
        t.classList.toggle('active', isActive);
        t.setAttribute('aria-selected', String(isActive));
      });
      renderShowcase(filter);
    });
  });

  renderShowcase('all');

  /* ------------------------------------------------------------------------
     9. PROJECT MANAGEMENT DASHBOARD (localStorage CRUD)
     ------------------------------------------------------------------------ */
  const statTotalEl = document.getElementById('stat-total');
  const statPendingEl = document.getElementById('stat-pending');
  const statProgressEl = document.getElementById('stat-progress');
  const statCompletedEl = document.getElementById('stat-completed');
  const progressPercentEl = document.getElementById('progress-percent');
  const progressFillEl = document.getElementById('progress-fill');
  const progressBarEl = document.getElementById('workspace-progressbar');

  const projectTableBody = document.getElementById('project-table-body');
  const emptyStateEl = document.getElementById('dashboard-empty-state');
  const searchInputEl = document.getElementById('project-search');
  const statusFilterEl = document.getElementById('filter-status');
  const priorityFilterEl = document.getElementById('filter-priority');

  const projectModal = document.getElementById('project-modal');
  const projectModalTitle = document.getElementById('project-modal-title');
  const projectForm = document.getElementById('project-form');
  const pmIdInput = document.getElementById('pm-project-id');
  const pmTitleInput = document.getElementById('pm-title');
  const pmTechInput = document.getElementById('pm-tech');
  const pmStatusInput = document.getElementById('pm-status');
  const pmPriorityInput = document.getElementById('pm-priority');
  const pmMemberInput = document.getElementById('pm-member');
  const pmDeadlineInput = document.getElementById('pm-deadline');

  let pendingDeleteId = null;

  function loadProjects() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(DEFAULT_DASHBOARD_PROJECTS));
        return [...DEFAULT_DASHBOARD_PROJECTS];
      }
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [...DEFAULT_DASHBOARD_PROJECTS];
    } catch {
      return [...DEFAULT_DASHBOARD_PROJECTS];
    }
  }

  let projects = loadProjects();

  function saveProjects() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(projects));
    } catch {
      // Ignore storage quota errors gracefully
    }
  }

  function addProjectFromShowcase(item) {
    const newItem = {
      id: `pm-${Date.now()}`,
      title: `Demo: ${item.title}`,
      technology: item.technology,
      status: 'Pending',
      priority: 'Medium',
      member: 'Nagarjuna',
      deadline: new Date(Date.now() + 14 * 86400000).toISOString().slice(0, 10),
    };
    projects.unshift(newItem);
    saveProjects();
    renderDashboard();
  }

  function updateDashboardStats() {
    const total = projects.length;
    const pending = projects.filter((p) => p.status === 'Pending').length;
    const inProgress = projects.filter((p) => p.status === 'In Progress').length;
    const completed = projects.filter((p) => p.status === 'Completed').length;
    const percent = total > 0 ? Math.round((completed / total) * 100) : 0;

    if (statTotalEl) statTotalEl.textContent = String(total);
    if (statPendingEl) statPendingEl.textContent = String(pending);
    if (statProgressEl) statProgressEl.textContent = String(inProgress);
    if (statCompletedEl) statCompletedEl.textContent = String(completed);
    if (progressPercentEl) progressPercentEl.textContent = `${percent}%`;
    if (progressFillEl) progressFillEl.style.width = `${percent}%`;
    if (progressBarEl) progressBarEl.setAttribute('aria-valuenow', String(percent));
  }

  function getStatusClass(status) {
    if (status === 'Completed') return 'status-completed';
    if (status === 'In Progress') return 'status-progress';
    return 'status-pending';
  }

  function getPriorityClass(priority) {
    if (priority === 'High') return 'priority-high';
    if (priority === 'Low') return 'priority-low';
    return 'priority-medium';
  }

  function openProjectModal(projectToEdit = null) {
    if (!projectModal || !projectForm) return;
    clearProjectFormErrors();

    if (projectToEdit) {
      projectModalTitle.textContent = 'Edit Project';
      pmIdInput.value = projectToEdit.id;
      pmTitleInput.value = projectToEdit.title;
      pmTechInput.value = projectToEdit.technology;
      pmStatusInput.value = projectToEdit.status;
      pmPriorityInput.value = projectToEdit.priority;
      pmMemberInput.value = projectToEdit.member;
      pmDeadlineInput.value = projectToEdit.deadline;
    } else {
      projectModalTitle.textContent = 'Add New Project';
      projectForm.reset();
      pmIdInput.value = '';
      pmDeadlineInput.value = new Date(Date.now() + 14 * 86400000).toISOString().slice(0, 10);
    }

    projectModal.hidden = false;
    document.body.style.overflow = 'hidden';
    pmTitleInput.focus();
  }

  function closeProjectModal() {
    if (!projectModal) return;
    projectModal.hidden = true;
    document.body.style.overflow = '';
  }

  function clearProjectFormErrors() {
    ['pm-title', 'pm-tech', 'pm-deadline'].forEach((id) => {
      const input = document.getElementById(id);
      const err = document.getElementById(`error-${id}`);
      if (input) input.classList.remove('invalid');
      if (err) err.textContent = '';
    });
  }

  function renderDashboard() {
    updateDashboardStats();
    if (!projectTableBody || !emptyStateEl) return;

    const query = (searchInputEl?.value || '').trim().toLowerCase();
    const statusFilter = statusFilterEl?.value || 'all';
    const priorityFilter = priorityFilterEl?.value || 'all';

    const filtered = projects.filter((p) => {
      const matchesQuery =
        !query ||
        p.title.toLowerCase().includes(query) ||
        p.technology.toLowerCase().includes(query) ||
        p.member.toLowerCase().includes(query);
      const matchesStatus = statusFilter === 'all' || p.status === statusFilter;
      const matchesPriority = priorityFilter === 'all' || p.priority === priorityFilter;
      return matchesQuery && matchesStatus && matchesPriority;
    });

    projectTableBody.innerHTML = '';

    if (filtered.length === 0) {
      emptyStateEl.hidden = false;
      return;
    }
    emptyStateEl.hidden = true;

    filtered.forEach((project) => {
      const tr = document.createElement('tr');

      // Title + Tech
      const tdTitle = document.createElement('td');
      const titleDiv = document.createElement('div');
      titleDiv.className = 'pm-title-cell';
      titleDiv.textContent = project.title;
      const techDiv = document.createElement('div');
      techDiv.className = 'pm-tech-cell';
      techDiv.textContent = project.technology;
      tdTitle.appendChild(titleDiv);
      tdTitle.appendChild(techDiv);

      // Status interactive selector
      const tdStatus = document.createElement('td');
      const statusSelect = document.createElement('select');
      statusSelect.className = `status-select-inline ${getStatusClass(project.status)}`;
      statusSelect.setAttribute('aria-label', `Status for ${project.title}`);
      ['Pending', 'In Progress', 'Completed'].forEach((st) => {
        const opt = document.createElement('option');
        opt.value = st;
        opt.textContent = st;
        if (st === project.status) opt.selected = true;
        statusSelect.appendChild(opt);
      });
      statusSelect.addEventListener('change', (e) => {
        project.status = e.target.value;
        saveProjects();
        renderDashboard();
      });
      tdStatus.appendChild(statusSelect);

      // Priority
      const tdPriority = document.createElement('td');
      const prioSpan = document.createElement('span');
      prioSpan.className = `priority-text ${getPriorityClass(project.priority)}`;
      prioSpan.textContent = project.priority;
      tdPriority.appendChild(prioSpan);

      // Assigned Member
      const tdMember = document.createElement('td');
      tdMember.textContent = project.member;

      // Deadline
      const tdDeadline = document.createElement('td');
      tdDeadline.className = 'tabular-nums';
      tdDeadline.textContent = project.deadline;

      // Actions
      const tdActions = document.createElement('td');
      tdActions.className = 'text-right';
      const actionsWrap = document.createElement('div');
      actionsWrap.className = 'row-actions';

      if (pendingDeleteId === project.id) {
        const confirmBtn = document.createElement('button');
        confirmBtn.type = 'button';
        confirmBtn.className = 'action-link-btn danger';
        confirmBtn.textContent = 'Confirm Delete';
        confirmBtn.addEventListener('click', () => {
          projects = projects.filter((item) => item.id !== project.id);
          pendingDeleteId = null;
          saveProjects();
          renderDashboard();
        });

        const cancelDelBtn = document.createElement('button');
        cancelDelBtn.type = 'button';
        cancelDelBtn.className = 'action-link-btn';
        cancelDelBtn.textContent = 'Cancel';
        cancelDelBtn.addEventListener('click', () => {
          pendingDeleteId = null;
          renderDashboard();
        });

        actionsWrap.appendChild(confirmBtn);
        actionsWrap.appendChild(cancelDelBtn);
      } else {
        const editBtn = document.createElement('button');
        editBtn.type = 'button';
        editBtn.className = 'action-link-btn';
        editBtn.textContent = 'Edit';
        editBtn.addEventListener('click', () => openProjectModal(project));

        const delBtn = document.createElement('button');
        delBtn.type = 'button';
        delBtn.className = 'action-link-btn danger';
        delBtn.textContent = 'Delete';
        delBtn.addEventListener('click', () => {
          pendingDeleteId = project.id;
          renderDashboard();
        });

        actionsWrap.appendChild(editBtn);
        actionsWrap.appendChild(delBtn);
      }

      tdActions.appendChild(actionsWrap);

      tr.appendChild(tdTitle);
      tr.appendChild(tdStatus);
      tr.appendChild(tdPriority);
      tr.appendChild(tdMember);
      tr.appendChild(tdDeadline);
      tr.appendChild(tdActions);
      projectTableBody.appendChild(tr);
    });
  }

  document.getElementById('open-add-project-btn')?.addEventListener('click', () => openProjectModal());
  document.getElementById('empty-add-project-btn')?.addEventListener('click', () => openProjectModal());
  document.getElementById('close-project-modal')?.addEventListener('click', closeProjectModal);
  document.getElementById('cancel-project-modal')?.addEventListener('click', closeProjectModal);

  projectModal?.addEventListener('click', (e) => {
    if (e.target === projectModal) closeProjectModal();
  });

  document.getElementById('reset-demo-projects-btn')?.addEventListener('click', () => {
    projects = [...DEFAULT_DASHBOARD_PROJECTS];
    pendingDeleteId = null;
    saveProjects();
    if (searchInputEl) searchInputEl.value = '';
    if (statusFilterEl) statusFilterEl.value = 'all';
    if (priorityFilterEl) priorityFilterEl.value = 'all';
    renderDashboard();
  });

  searchInputEl?.addEventListener('input', renderDashboard);
  statusFilterEl?.addEventListener('change', renderDashboard);
  priorityFilterEl?.addEventListener('change', renderDashboard);

  projectForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    clearProjectFormErrors();

    const title = pmTitleInput.value.trim();
    const technology = pmTechInput.value.trim();
    const deadline = pmDeadlineInput.value;
    let valid = true;

    if (title.length < 2) {
      pmTitleInput.classList.add('invalid');
      document.getElementById('error-pm-title').textContent = 'Please enter a valid project title.';
      valid = false;
    }
    if (technology.length < 2) {
      pmTechInput.classList.add('invalid');
      document.getElementById('error-pm-tech').textContent = 'Please specify the technology or domain.';
      valid = false;
    }
    if (!deadline) {
      pmDeadlineInput.classList.add('invalid');
      document.getElementById('error-pm-deadline').textContent = 'Please select a project deadline.';
      valid = false;
    }

    if (!valid) return;

    const existingId = pmIdInput.value;
    if (existingId) {
      const idx = projects.findIndex((p) => p.id === existingId);
      if (idx !== -1) {
        projects[idx] = {
          ...projects[idx],
          title,
          technology,
          status: pmStatusInput.value,
          priority: pmPriorityInput.value,
          member: pmMemberInput.value,
          deadline,
        };
      }
    } else {
      projects.unshift({
        id: `pm-${Date.now()}`,
        title,
        technology,
        status: pmStatusInput.value,
        priority: pmPriorityInput.value,
        member: pmMemberInput.value,
        deadline,
      });
    }

    saveProjects();
    renderDashboard();
    closeProjectModal();
  });

  renderDashboard();

  /* ------------------------------------------------------------------------
     10. CONTACT FORM VALIDATION
     ------------------------------------------------------------------------ */
  const contactForm = document.getElementById('contact-form');
  const contactSuccessBanner = document.getElementById('contact-success-banner');
  const contactSuccessText = document.getElementById('contact-success-text');

  function setFieldError(inputId, errorId, message) {
    const input = document.getElementById(inputId);
    const err = document.getElementById(errorId);
    if (input) input.classList.toggle('invalid', Boolean(message));
    if (err) err.textContent = message;
  }

  contactForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    if (contactSuccessBanner) contactSuccessBanner.hidden = true;

    const fullName = document.getElementById('contact-name').value.trim();
    const email = document.getElementById('contact-email').value.trim();
    const college = document.getElementById('contact-college').value.trim();
    const message = document.getElementById('contact-message').value.trim();

    let isValid = true;

    if (fullName.length < 2) {
      setFieldError('contact-name', 'error-contact-name', 'Please enter your full name (at least 2 characters).');
      isValid = false;
    } else {
      setFieldError('contact-name', 'error-contact-name', '');
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    if (!emailRegex.test(email)) {
      setFieldError('contact-email', 'error-contact-email', 'Please enter a valid email address.');
      isValid = false;
    } else {
      setFieldError('contact-email', 'error-contact-email', '');
    }

    if (college.length < 2) {
      setFieldError('contact-college', 'error-contact-college', 'Please enter your college or institution name.');
      isValid = false;
    } else {
      setFieldError('contact-college', 'error-contact-college', '');
    }

    if (message.length < 10) {
      setFieldError('contact-message', 'error-contact-message', 'Please enter a message of at least 10 characters.');
      isValid = false;
    } else {
      setFieldError('contact-message', 'error-contact-message', '');
    }

    if (!isValid) return;

    if (contactSuccessBanner && contactSuccessText) {
      contactSuccessText.textContent = `Thank you, ${fullName} (${college}). Your inquiry has been validated on the frontend. Because this site runs strictly on HTML, CSS, and JavaScript with no server backend, actual message transmission requires connecting a future backend endpoint or form service for www.nextgeninnov8.in.`;
      contactSuccessBanner.hidden = false;
    }
    contactForm.reset();
  });

  /* ------------------------------------------------------------------------
     11. NEXTGEN AI FLOATING ASSISTANT (RULE-BASED + ADAPTER READY)
     ------------------------------------------------------------------------ */
  const AI_WELCOME_MESSAGE =
    "Hello! Welcome to NextGen Innov8. I'm your AI assistant. How can I help you explore our technology programs and projects?";

  const QUICK_QUESTIONS = [
    'What is NextGen Innov8?',
    'What technology programs do you offer?',
    'What is Robotics?',
    'What is IoT?',
    'What is Artificial Intelligence?',
    'Tell me about your projects.',
    'How can colleges connect with NextGen Innov8?',
  ];

  /**
   * Future API Integration Adapter:
   * Replace `generateReply` with a `fetch('/api/nextgen-ai', ...)` call
   * to a secure backend proxy when server infrastructure is added.
   * Never place private API keys inside frontend JavaScript.
   */
  const NextGenAIApiAdapter = {
    mode: 'local-rule-based',
    async getResponse(userText) {
      const q = userText.toLowerCase().trim();

      if (q.includes('what is nextgen') || q.includes('about') || q.includes('who are you') || q.includes('motto') || q.includes('tagline')) {
        return 'NextGen Innov8 Educational Institution ("Education Beyond Imagination" · Learn • Innovate • Excel) is an educational technology startup focused on bringing practical learning experiences in Electronics, Internet of Things (IoT), Robotics, and Artificial Intelligence to college students. Visit www.nextgeninnov8.in or explore the About section above.';
      }

      if (q.includes('program') || q.includes('course') || q.includes('offer') || q.includes('training')) {
        return 'NextGen Innov8 offers four core practical technology programs: 1) Electronics (circuit boards, resistors, sensors, microcontrollers), 2) Internet of Things / IoT (smart devices, connected sensors, wireless communication, IoT networks), 3) Robotics (robotic arms, automation systems, motors, sensors), and 4) Artificial Intelligence (AI neural networks, machine learning concepts, intelligent automation).';
      }

      if (q.includes('robotics') || q.includes('robot')) {
        return 'Our Robotics program introduces college students to robotic arms, automation systems, motors, actuators, feedback sensors, and intelligent machines. You can inspect our "6-Axis Robotic Arm Kinematics" sample demo in the Robotics & Electronics Showcase section.';
      }

      if (q.includes('iot') || q.includes('internet of things') || q.includes('smart device')) {
        return 'Our Internet of Things (IoT) program focuses on smart devices, connected sensors, wireless communication protocols, and IoT telemetry networks. Check out our "Wireless Multi-Node IoT Gateway" and "Smart Classroom Energy Automation" sample demos in the Showcase section.';
      }

      if (q.includes('artificial intelligence') || q === 'what is ai?' || q.includes(' ai ') || q.includes('neural') || q.includes('machine learning')) {
        return 'Our Artificial Intelligence program covers AI neural networks, core machine learning workflows, intelligent automation, and digital intelligence concepts. See our "Edge Vision Object Classifier Concept" in the Showcase section for a practical example.';
      }

      if (q.includes('electronics') || q.includes('arduino') || q.includes('circuit') || q.includes('sensor')) {
        return 'Our Electronics track builds practical skills with circuit boards, resistors, sensors, and microcontrollers. In our Showcase, you can inspect sample demos including "Precision Signal & Power Regulator PCB", "Ultrasonic Obstacle & Servo Scanner" (Arduino), and "Environmental Telemetry Sensor Array".';
      }

      if (q.includes('project') || q.includes('showcase') || q.includes('demo') || q.includes('dashboard')) {
        return 'We feature 7 clearly labelled sample/demo project concepts across Robotics, Electronics, Arduino, Smart Automation, Sensors, IoT, and AI in the Showcase section. You can also manage, add, edit, search, and filter projects locally in the Project Management Dashboard using browser localStorage.';
      }

      if (q.includes('college') || q.includes('connect') || q.includes('contact') || q.includes('workshop') || q.includes('website')) {
        return 'Colleges and student coordinators can connect with NextGen Innov8 through the Contact form on this page or via www.nextgeninnov8.in. Fill in your Full Name, Email, College / Institution, and Message in the Contact section to get started.';
      }

      if (q.includes('team') || q.includes('manager') || q.includes('nagarjuna') || q.includes('harsha') || q.includes('harinath') || q.includes('susmitha')) {
        return 'NextGen Innov8 is led by Manager Nagarjuna alongside team members Harsha Vardhan, Harinath, and Susmitha. You can view their profiles in the "Our Management & Team" section.';
      }

      if (q.includes('hello') || q.includes('hi') || q.includes('hey')) {
        return 'Hello! Welcome to NextGen Innov8. Feel free to ask about our Electronics, IoT, Robotics, and AI programs, sample showcase projects, team, or how colleges can connect with us.';
      }

      return 'I can help answer questions about NextGen Innov8, our 4 technology programs (Electronics, IoT, Robotics, AI), our 7 sample demo projects, the Project Management Dashboard, our team, and how colleges can connect with us via www.nextgeninnov8.in. Try clicking one of the quick suggestion buttons below!';
    },
  };

  const aiFabToggle = document.getElementById('ai-fab-toggle');
  const aiChatWindow = document.getElementById('ai-chat-window');
  const aiCloseBtn = document.getElementById('ai-close-btn');
  const aiClearBtn = document.getElementById('ai-clear-btn');
  const aiMessagesEl = document.getElementById('ai-messages');
  const aiSuggestionsEl = document.getElementById('ai-suggestions');
  const aiChatForm = document.getElementById('ai-chat-form');
  const aiChatInput = document.getElementById('ai-chat-input');

  function loadChatHistory() {
    try {
      const raw = sessionStorage.getItem(CHAT_SESSION_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {
      // Ignore sessionStorage failures
    }
    return [{ sender: 'bot', text: AI_WELCOME_MESSAGE }];
  }

  let chatHistory = loadChatHistory();

  function saveChatHistory() {
    try {
      sessionStorage.setItem(CHAT_SESSION_KEY, JSON.stringify(chatHistory));
    } catch {
      // Ignore sessionStorage failures
    }
  }

  function renderChatMessages() {
    if (!aiMessagesEl) return;
    aiMessagesEl.innerHTML = '';
    chatHistory.forEach((msg) => {
      const div = document.createElement('div');
      div.className = `ai-msg ${msg.sender === 'user' ? 'ai-msg-user' : 'ai-msg-bot'}`;
      div.textContent = msg.text;
      aiMessagesEl.appendChild(div);
    });
    aiMessagesEl.scrollTop = aiMessagesEl.scrollHeight;
  }

  function showTypingIndicator() {
    if (!aiMessagesEl) return null;
    const bubble = document.createElement('div');
    bubble.className = 'ai-msg ai-msg-bot';
    const dots = document.createElement('div');
    dots.className = 'ai-typing-dots';
    dots.setAttribute('aria-label', 'NEXTGEN AI is typing');
    dots.innerHTML = '<span></span><span></span><span></span>';
    bubble.appendChild(dots);
    aiMessagesEl.appendChild(bubble);
    aiMessagesEl.scrollTop = aiMessagesEl.scrollHeight;
    return bubble;
  }

  async function handleUserChatSubmit(text) {
    const clean = text.trim();
    if (!clean) return;

    chatHistory.push({ sender: 'user', text: clean });
    saveChatHistory();
    renderChatMessages();

    const typingNode = showTypingIndicator();
    const delay = prefersReducedMotion ? 80 : 480;

    setTimeout(async () => {
      const reply = await NextGenAIApiAdapter.getResponse(clean);
      if (typingNode && typingNode.parentNode) {
        typingNode.parentNode.removeChild(typingNode);
      }
      chatHistory.push({ sender: 'bot', text: reply });
      saveChatHistory();
      renderChatMessages();
    }, delay);
  }

  function toggleChatWindow(forceOpen) {
    if (!aiChatWindow || !aiFabToggle) return;
    const shouldOpen = typeof forceOpen === 'boolean' ? forceOpen : aiChatWindow.hidden;
    aiChatWindow.hidden = !shouldOpen;
    aiFabToggle.setAttribute('aria-expanded', String(shouldOpen));
    if (shouldOpen) {
      renderChatMessages();
      setTimeout(() => aiChatInput?.focus(), 60);
    }
  }

  // Render quick suggestion chips
  if (aiSuggestionsEl) {
    QUICK_QUESTIONS.forEach((question) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'ai-suggestion-btn';
      btn.textContent = question;
      btn.addEventListener('click', () => {
        handleUserChatSubmit(question);
      });
      aiSuggestionsEl.appendChild(btn);
    });
  }

  aiFabToggle?.addEventListener('click', () => toggleChatWindow());
  aiCloseBtn?.addEventListener('click', () => toggleChatWindow(false));
  document.getElementById('open-ai-from-contact')?.addEventListener('click', () => toggleChatWindow(true));

  aiClearBtn?.addEventListener('click', () => {
    chatHistory = [{ sender: 'bot', text: AI_WELCOME_MESSAGE }];
    saveChatHistory();
    renderChatMessages();
  });

  aiChatForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!aiChatInput) return;
    const text = aiChatInput.value;
    aiChatInput.value = '';
    handleUserChatSubmit(text);
  });

  renderChatMessages();

  // Close modals / AI chat with Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeDetailModal();
      closeProjectModal();
      if (aiChatWindow && !aiChatWindow.hidden) {
        toggleChatWindow(false);
      }
    }
  });

  // Footer dynamic year
  const footerYear = document.getElementById('footer-year');
  if (footerYear) {
    footerYear.textContent = String(new Date().getFullYear());
  }
})();
