/**
 * Portfolio interactions and project rendering for Mohammad Danish Ansari.
 * Kept dependency-free so the static site loads fast on GitHub Pages.
 */

const PROFILE = {
  github: 'https://github.com/danishansari-dev',
  linkedin: 'https://linkedin.com/in/danishansari-dev',
  leetcode: 'https://leetcode.com/u/danishansari-dev/',
  portfolio: 'https://danishansari.dev',
  email: 'danishansari.dev@gmail.com',
  phone: '+917300969491'
};

const roles = [
  'AI / Machine Learning Engineer',
  'Data Scientist',
  'Generative AI & RAG Builder',
  'Full-Stack AI Developer',
  'MLOps & Backend Engineer'
];

const featuredProjects = [
  {
    name: 'Raj Shamani Neural TTS Studio',
    subtitle: 'Multilingual Voice Cloning (VoxCPM2 + LoRA)',
    period: '2026',
    highlight: '+20.4% Speaker Sim',
    highlights: [
      'Fine-tuned VoxCPM2 with LoRA (r = 32, bf16) for English, Hindi & Hinglish narration, boosting mean ECAPA-TDNN speaker similarity by +20.4% (0.5874 -> 0.7070) across 14 evaluation prompts.',
      'Built an automated audio curation pipeline (Silero VAD, ECAPA-TDNN verification, faster-whisper large-v3) isolating 884 verified clips (3.85 hrs, 35.48 dB SNR) with zero-leakage splits and 15 GB T4 OOM guardrails.',
      'Developed a FastAPI + React/TypeScript/Tailwind CSS Studio featuring -16 LUFS long-form synthesis, remote GPU worker bridging, Docker deployment, and 23 pytest checks.'
    ],
    tags: ['PyTorch', 'VoxCPM2', 'LoRA / PEFT', 'faster-whisper', 'FastAPI', 'TypeScript', 'Docker'],
    repoUrl: 'https://github.com/danishansari-dev/tts-raj-shamani'
  },
  {
    name: 'Disease Prediction System',
    subtitle: 'Multi-Model ML Health Diagnostic Platform',
    period: '2026',
    highlight: '~98% Model Compression',
    highlights: [
      'Classifies 41 disease categories from 132 binary symptom inputs categorized into 6 body system domains.',
      'Trained and benchmarked 5 ML algorithms (Random Forest, XGBoost, Decision Tree, KNN, MLP) into a consensus view engine generating calibrated top-5 differential diagnosis probabilities.',
      'Reduced model artifacts by ~98% (KNN 35 MB to 0.68 MB) via joblib level-3 compression with sub-second Streamlit caching and pytest pipelines.'
    ],
    tags: ['Python', 'Scikit-learn', 'XGBoost', 'Streamlit', 'Pytest'],
    liveUrl: 'https://disease-prediction-app.streamlit.app',
    repoUrl: 'https://github.com/danishansari-dev/Disease-Prediction-Based-On-Symptoms'
  },
  {
    name: 'Multi-Agent Healthcare RAG Assistant',
    subtitle: 'Agentic Retrieval & Medical Imaging',
    period: '2025 – 2026',
    highlight: 'LangGraph + Qdrant',
    highlights: [
      'Engineered a multi-agent medical assistant with LangGraph and FastAPI, integrating confidence-based agent handoff between RAG, real-time web search, and LangChain input/output guardrails.',
      'Built an agentic hybrid RAG pipeline using Docling PDF parsing, Qdrant hybrid search (BM25 + dense embeddings), and Hugging Face cross-encoder reranking with source document and image citations.',
      'Integrated PyTorch medical imaging models (Chest X-ray classification, skin lesion segmentation), Gemini LLM/Vision, human-in-the-loop verification, and containerized Docker deployment.'
    ],
    tags: ['LangGraph', 'LangChain', 'FastAPI', 'Qdrant', 'Docling', 'PyTorch', 'Docker'],
    repoUrl: 'https://github.com/danishansari-dev/healthcare-multi-agent-ai'
  },
  {
    name: 'AI GitHub Analyzer',
    subtitle: 'Developer Analytics & LLM Tool',
    period: '2025 – 2026',
    highlight: 'Sub-3s Repo Audit',
    highlights: [
      'Cuts candidate repository audit time from 10+ mins to sub-3s using async PyGithub extraction and Groq LPU (LLaMA 3.3 70B).',
      'Parses repo metadata and commit patterns to score job-fit across 5 tech roles and generate tailored resume bullets.',
      'Responsive React + Tailwind CSS dashboard on Vercel backed by a rate-limited API service on Railway.'
    ],
    tags: ['Groq API', 'LLaMA 3.3 70B', 'Python', 'React', 'Tailwind CSS', 'Railway'],
    liveUrl: 'https://ai-github-analyzer.vercel.app',
    repoUrl: 'https://github.com/danishansari-dev/ai-github-analyzer'
  },
  {
    name: 'NeuralRead',
    subtitle: 'Chrome Extension & Generative AI SaaS Platform',
    period: '2025 – 2026',
    highlight: 'Sub-150ms Vector Search',
    highlights: [
      'Hybrid retrieval engine pairing Extractive Summarization (TextRank/LSA) with OpenAI Embeddings + Supabase pgvector.',
      'Dynamic React dashboard with a D3.js force-directed knowledge graph rendering semantic topic clusters in real time.',
      'Manifest V3 Chrome extension using content scripts for DOM extraction and background service workers for API sync.'
    ],
    tags: ['OpenAI API', 'RAG', 'pgvector', 'TextRank/LSA', 'D3.js', 'Chrome MV3'],
    liveUrl: 'https://neural-read-dashboard.vercel.app',
    repoUrl: 'https://github.com/danishansari-dev/neural-read'
  },
  {
    name: 'Universal Video Speed Controller',
    subtitle: 'Cross-Browser HTML5 Video Speed Extension (Chrome & Firefox)',
    period: 'v0.3.1 · 2026',
    highlight: 'Chrome & Firefox',
    highlights: [
      'Controls HTML5 video playback from 0.25x to 10.0x across YouTube, Netflix, Coursera, and web players with a floating widget and fullscreen HUD.',
      'Supports customizable hotkeys, Hold X temporary boost, per-site/per-channel speed rules, site gating, and 100% local watch-time insights.',
      'Built in vanilla JS with MutationObserver and obstacle-avoidance HUD placement (Chrome MV3 & Firefox MV2) backed by Jest tests.'
    ],
    tags: ['JavaScript', 'Chrome MV3', 'Firefox MV2', 'HTML5 Video', 'Jest'],
    liveUrl: 'https://danishansari-dev.github.io/universal-video-speed-controller/',
    liveLabel: 'Live Site',
    repoUrl: 'https://github.com/danishansari-dev/universal-video-speed-controller',
    extraLinks: [
      {
        label: 'Chrome Store',
        url: 'https://chromewebstore.google.com/detail/universal-video-speed-con/gjinmpjidodkbcgooeldokolkgejcfcp',
        icon: 'fab fa-chrome'
      },
      {
        label: 'Firefox Add-on',
        url: 'https://addons.mozilla.org/en-US/firefox/addon/universal-video-speed-ctrl/',
        icon: 'fab fa-firefox-browser'
      }
    ]
  }
];

const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');
const navbar = document.querySelector('.navbar');
let scrollTimeout;
let roleIndex = 0;
let charIndex = roles[0].length;
let isDeleting = true;

if (navToggle && navLinks) {
  navToggle.addEventListener('click', () => {
    const isExpanded = navLinks.classList.toggle('active');
    navToggle.setAttribute('aria-expanded', isExpanded ? 'true' : 'false');
  });

  document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('active');
      navToggle.setAttribute('aria-expanded', 'false');
    });
  });
}

/**
 * Keeps the fixed navigation readable once content scrolls under it.
 * @returns {void}
 */
function throttledScrollHandler() {
  if (!navbar) return;

  if (window.scrollY > 100) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
}

window.addEventListener('scroll', () => {
  if (scrollTimeout) return;

  scrollTimeout = setTimeout(() => {
    throttledScrollHandler();
    scrollTimeout = null;
  }, 100);
}, { passive: true });

/**
 * Rotates role titles in the hero subtitle to reflect ML, Data Science, and GenAI breadth.
 * @returns {void}
 */
function typewriter() {
  const typewriterEl = document.getElementById('typewriter');
  if (!typewriterEl) return;

  const currentRole = roles[roleIndex];
  charIndex = isDeleting ? charIndex - 1 : charIndex + 1;
  typewriterEl.textContent = currentRole.substring(0, charIndex);

  let speed = isDeleting ? 40 : 75;

  if (!isDeleting && charIndex === currentRole.length) {
    speed = 1800;
    isDeleting = true;
  } else if (isDeleting && charIndex === 0) {
    isDeleting = false;
    roleIndex = (roleIndex + 1) % roles.length;
    speed = 400;
  }

  setTimeout(typewriter, speed);
}

/**
 * Enables smooth single-page navigation for in-page anchor links.
 * @returns {void}
 */
function setupSmoothScrolling() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const href = this.getAttribute('href');
      if (!href || href === '#') return;

      const target = document.querySelector(href);
      if (!target) return;

      e.preventDefault();
      target.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    });
  });
}

/**
 * Validates external project URLs so only safe HTTP(S) destinations are rendered.
 * @param {string} url - Candidate external link URL.
 * @returns {string} Validated URL or '#' if invalid.
 */
function safeUrl(url) {
  if (typeof url !== 'string') return '#';
  const trimmed = url.trim();
  return /^https?:\/\//i.test(trimmed) ? trimmed : '#';
}

/**
 * Renders featured portfolio projects from static resume metadata without API rate limits.
 * @returns {void}
 */
function renderFeaturedProjects() {
  const projectsContainer = document.getElementById('projectsContainer');
  if (!projectsContainer) return;

  projectsContainer.innerHTML = '';

  featuredProjects.forEach((project, index) => {
    projectsContainer.appendChild(createProjectCard(project, index));
  });
}

/**
 * Builds one project card containing metrics, highlights, stack tags, and demo/repo links.
 * @param {{
 *   name: string,
 *   subtitle: string,
 *   period: string,
 *   highlight: string,
 *   highlights: string[],
 *   tags: string[],
 *   liveUrl: string,
 *   liveLabel?: string,
 *   repoUrl: string,
 *   extraLinks?: Array<{label: string, url: string, icon: string}>
 * }} project - Portfolio project data.
 * @param {number} index - Position used to stagger scroll reveal animation.
 * @returns {HTMLDivElement} Project card element.
 */
function createProjectCard(project, index) {
  const card = document.createElement('div');
  card.className = 'project-card';
  card.setAttribute('data-reveal', 'fade-up');
  card.setAttribute('data-reveal-delay', (index * 75).toString());

  const bulletItems = project.highlights
    .map(item => `<li>${escapeHtml(item)}</li>`)
    .join('');

  const tags = project.tags
    .map(tag => `<span>${escapeHtml(tag)}</span>`)
    .join('');

  const liveHref = project.liveUrl ? escapeHtml(safeUrl(project.liveUrl)) : '';
  const liveLabel = escapeHtml(project.liveLabel || 'Live Demo');
  const repoHref = escapeHtml(safeUrl(project.repoUrl));

  const liveButton = liveHref && liveHref !== '#'
    ? `<a href="${liveHref}" class="project-link-primary" target="_blank" rel="noopener noreferrer">
        <i class="fas fa-up-right-from-square"></i> ${liveLabel}
      </a>`
    : '';
  const repoClass = liveButton ? '' : ' class="project-link-primary"';

  const extraButtons = Array.isArray(project.extraLinks)
    ? project.extraLinks
        .map(item => `
          <a href="${escapeHtml(safeUrl(item.url))}" target="_blank" rel="noopener noreferrer">
            <i class="${escapeHtml(item.icon)}"></i> ${escapeHtml(item.label)}
          </a>
        `)
        .join('')
    : '';

  card.innerHTML = `
    <div class="project-meta">
      <span class="project-date">${escapeHtml(project.period)}</span>
      <span class="project-stars">${escapeHtml(project.highlight)}</span>
    </div>
    <h3>${escapeHtml(project.name)}</h3>
    <p class="project-subtitle">${escapeHtml(project.subtitle)}</p>
    <ul class="project-highlights">${bulletItems}</ul>
    <div class="tags">${tags}</div>
    <div class="project-links">
      ${liveButton}
      <a href="${repoHref}"${repoClass} target="_blank" rel="noopener noreferrer">
        <i class="fab fa-github"></i> GitHub
      </a>
      ${extraButtons}
    </div>
  `;

  return card;
}

/**
 * Escapes HTML special characters before inserting project strings into card markup.
 * @param {string} unsafe - Raw string that may contain HTML-reserved characters.
 * @returns {string} Escaped string safe for HTML interpolation.
 */
function escapeHtml(unsafe) {
  if (!unsafe) return '';

  return unsafe
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

/**
 * Applies the requested color theme across the document root and updates switcher button states.
 * @param {'light' | 'dark'} theme - Target color scheme name.
 * @param {boolean} persist - Whether to store the explicit user preference in localStorage.
 * @returns {void}
 */
function applyTheme(theme, persist) {
  const normalized = theme === 'dark' ? 'dark' : 'light';
  document.documentElement.setAttribute('data-theme', normalized);

  const themeColorMeta = document.getElementById('themeColorMeta');
  if (themeColorMeta) {
    themeColorMeta.setAttribute('content', normalized === 'dark' ? '#0b1120' : '#ffffff');
  }

  document.querySelectorAll('[data-theme-option]').forEach(button => {
    const isActive = button.getAttribute('data-theme-option') === normalized;
    button.setAttribute('aria-pressed', isActive ? 'true' : 'false');
    button.classList.toggle('is-active', isActive);
  });

  if (persist) {
    try {
      localStorage.setItem('theme', normalized);
    } catch (e) {
      // Ignore storage errors in restricted browsing contexts.
    }
  }
}

/**
 * Wires light/dark theme buttons and keeps system theme in sync when no manual preference is saved.
 * @returns {void}
 */
function setupThemeToggle() {
  const initialTheme = document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
  applyTheme(initialTheme, false);

  document.querySelectorAll('[data-theme-option]').forEach(button => {
    button.addEventListener('click', () => {
      const selected = button.getAttribute('data-theme-option') === 'dark' ? 'dark' : 'light';
      applyTheme(selected, true);
    });
  });

  if (window.matchMedia) {
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    const handleSystemChange = (event) => {
      try {
        if (localStorage.getItem('theme')) return;
      } catch (e) {
        // Proceed with system theme change if storage cannot be read.
      }
      applyTheme(event.matches ? 'dark' : 'light', false);
    };

    if (typeof mediaQuery.addEventListener === 'function') {
      mediaQuery.addEventListener('change', handleSystemChange);
    } else if (typeof mediaQuery.addListener === 'function') {
      mediaQuery.addListener(handleSystemChange);
    }
  }
}

const scrollToTopBtn = document.createElement('button');
scrollToTopBtn.innerHTML = '<i class="fas fa-chevron-up"></i>';
scrollToTopBtn.className = 'scroll-to-top';
scrollToTopBtn.setAttribute('aria-label', 'Scroll to top');

document.body.appendChild(scrollToTopBtn);

window.addEventListener('scroll', () => {
  scrollToTopBtn.classList.toggle('is-visible', window.scrollY > 500);
}, { passive: true });

scrollToTopBtn.addEventListener('click', () => {
  window.scrollTo({
    top: 0,
    behavior: 'smooth'
  });
});

document.addEventListener('DOMContentLoaded', () => {
  setupThemeToggle();
  // Keep initial role readable on first paint before starting the typewriter cycle.
  setTimeout(typewriter, 1800);
  setupSmoothScrolling();
  renderFeaturedProjects();
});
