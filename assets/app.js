(() => {
  const GITHUB_USER = "medhattfathy";
  const CACHE_KEY = "0xmedhat_repos_cache_v2";
  const CACHE_TTL_MS = 60 * 1000; // 1 minute

  const LANG_COLORS = {
    Python: "#3572A5",
    JavaScript: "#f1e05a",
    TypeScript: "#3178c6",
    HTML: "#e34c26",
    CSS: "#563d7c",
    PowerShell: "#012456",
    Shell: "#89e051",
    Kotlin: "#A97BFF",
    Java: "#b07219",
    Go: "#00ADD8",
    Rust: "#dea584",
    C: "#555555",
    "C++": "#f34b7d",
    "C#": "#178600",
    YAML: "#cb171e",
    Dockerfile: "#384d54",
  };

  const I18N = {
    en: {
      nav_about: "About",
      nav_projects: "Projects",
      nav_gitbook: "Knowledge Base",
      nav_connect: "Connect",
      hero_role_pill: "Cyber Security Analyst @ Coordinates ME",
      hero_greeting: "Hi, I’m",
      hero_bio:
        "The guy who seeks knowledge — defending systems, hunting threats, investigating incidents, and building practical open-source tools. Every public project I build shows up here automatically.",
      btn_projects: "Explore Projects",
      btn_gitbook: "GitBook Whoami",
      stat_original: "Original Projects",
      stat_curated: "Curated Resources",
      stat_notes: "GitBook Notes",
      stat_stars: "GitHub Stars",
      about_title: "About Me",
      about_desc:
        "I’m a Cyber Security Analyst @ Coordinates ME, driven by curiosity across InfoSec, SOC operations, Threat Hunting, and Digital Forensics & Incident Response (DFIR). I document what I learn in public through GitBook notes, hands-on write-ups, and practical open-source tools.",
      pillar1_title: "SOC & Detection",
      pillar1_desc:
        "Alert triage, SIEM engineering, detection use cases, and monitoring with ELK, Splunk, MS Sentinel, and Windows Event Logs.",
      pillar2_title: "Threat Hunting",
      pillar2_desc:
        "Hypothesis-driven hunts using KQL & MDE Advanced Hunting, Zeek/Wireshark network analysis, and Active Directory attack detection.",
      pillar3_title: "DFIR & Forensics",
      pillar3_desc:
        "Disk, memory, file-system, and RDP cache forensics across Windows and Linux, backed by CyberDefenders & TryHackMe write-ups.",
      pillar4_title: "Tools & Automation",
      pillar4_desc:
        "Building clean, practical Python scripts, Windows desktop apps, browser extensions, and progressive web apps shipped via GitHub Releases & Pages.",
      projects_title: "Projects & Repositories",
      projects_desc:
        "Automatically updated whenever a new public repository is pushed to GitHub — synced hourly by GitHub Actions plus live API refresh.",
      tab_original: "Original Projects",
      tab_curated: "Curated / Forks",
      tab_all: "All",
      search_placeholder: "Search projects, topics, or languages…",
      all_languages: "All languages",
      sync_loading: "Syncing with GitHub…",
      sync_live: "Live synced with GitHub",
      sync_snapshot: "Synced snapshot",
      sync_error: "Showing saved snapshot",
      source_code: "Source",
      live_demo: "Live Demo",
      release_btn: "Release",
      featured: "Featured",
      fork_tag: "Fork",
      no_desc: "No description yet — explore the repository for details.",
      no_results: "No repositories match your current filter.",
      updated_prefix: "Updated",
      gitbook_title: "Knowledge Base & Write-ups",
      btn_open_gitbook: "Open Full GitBook",
      gitbook_desc:
        "My continuous cybersecurity notebook — lab write-ups, threat hunting guides, KQL & SIEM queries, DFIR notes, Arabic explainers, and SOC roadmaps.",
      connect_title: "Stay Connected",
      connect_desc:
        "Always open to discussing SOC engineering, threat hunting, DFIR investigations, or new open-source ideas.",
      connect_gitbook: "Read GitBook Notes",
      footer_auto: "Auto-synced with GitHub & GitBook",
      footer_source: "Source",
      lang_toggle: "عربي",
      gb_all: "All Notes",
      gb_writeups: "Write-ups",
      gb_hunting: "Threat Hunting & Detections",
      gb_dfir: "DFIR, SIEM & KQL",
      gb_roadmaps: "Roadmaps & Prep",
    },
    ar: {
      nav_about: "عنّي",
      nav_projects: "المشاريع",
      nav_gitbook: "ملاحظاتي",
      nav_connect: "تواصل معي",
      hero_role_pill: "Cyber Security Analyst @ Coordinates ME",
      hero_greeting: "أهلاً، أنا",
      hero_bio:
        "بحب أتعلم دايماً في عالم الأمن السيبراني — SOC و Threat Hunting و DFIR وبناء أدوات عملية مفتوحة المصدر. أي مشروع عام جديد أعمله على GitHub بيتضاف هنا تلقائي.",
      btn_projects: "استعرض المشاريع",
      btn_gitbook: "صفحة Whoami على GitBook",
      stat_original: "مشاريعي الخاصة",
      stat_curated: "مصادر مجمعة (Forks)",
      stat_notes: "صفحات GitBook",
      stat_stars: "نجوم GitHub",
      about_title: "نبذة عني",
      about_desc:
        "أنا محلل أمن سيبراني (Cyber Security Analyst) في Coordinates ME، مهتم بـ InfoSec و SOC و Threat Hunting و Digital Forensics & Incident Response (DFIR). بحب أوثق كل اللي بتعلمه على GitBook من ملاحظات و Write-ups وروادماب وأدوات عملية.",
      pillar1_title: "SOC & Detection",
      pillar1_desc:
        "تحليل التنبيهات وبناء Use Cases والمراقبة باستخدام ELK و Splunk و MS Sentinel و Windows Event Logs.",
      pillar2_title: "Threat Hunting",
      pillar2_desc:
        "صيد التهديدات المبني على الفرضيات باستخدام KQL و MDE Advanced Hunting وتحليل الشبكات بـ Zeek و Wireshark واكتشاف هجمات Active Directory.",
      pillar3_title: "DFIR & Forensics",
      pillar3_desc:
        "التحليل الجنائي الرقمي للأقراص والذاكرة وأنظمة الملفات على Windows و Linux مع حلول تحديات CyberDefenders و TryHackMe.",
      pillar4_title: "الأدوات والأتمتة",
      pillar4_desc:
        "تطوير سكربتات Python وتطبيقات Windows وإضافات متصفح وتطبيقات ويب عملية منشورة عبر GitHub Releases و GitHub Pages.",
      projects_title: "المشاريع والمستودعات",
      projects_desc:
        "بتتحدث تلقائياً مع أي مشروع عام جديد أعمله على GitHub — من خلال GitHub Actions كل ساعة بالإضافة لتحديث مباشر من GitHub API.",
      tab_original: "مشاريعي الخاصة",
      tab_curated: "مصادر مجمعة",
      tab_all: "الكل",
      search_placeholder: "ابحث باسم المشروع أو اللغة أو الموضوع…",
      all_languages: "كل اللغات",
      sync_loading: "جاري المزامنة مع GitHub…",
      sync_live: "متزامن مباشرة مع GitHub",
      sync_snapshot: "نسخة محفوظة ومحدثة",
      sync_error: "عرض النسخة المحفوظة",
      source_code: "الكود",
      live_demo: "تشغيل مباشر",
      release_btn: "الإصدار",
      featured: "مميز",
      fork_tag: "Fork",
      no_desc: "لا يوجد وصف بعد — افتح المستودع للتفاصيل.",
      no_results: "مفيش مشاريع مطابقة للبحث أو الفلتر الحالي.",
      updated_prefix: "آخر تحديث",
      gitbook_title: "قاعدة المعرفة والـ Write-ups",
      btn_open_gitbook: "افتح GitBook كامل",
      gitbook_desc:
        "مساحة الملاحظات الخاصة بيا في الأمن السيبراني — Write-ups، أدلة Threat Hunting، كويريز KQL و SIEM، ملاحظات DFIR، شروحات بالعربي وروادماب SOC.",
      connect_title: "خليك على تواصل",
      connect_desc:
        "أهلاً دايماً بأي نقاش حوالين SOC، Threat Hunting، DFIR، أو أفكار مشاريع مفتوحة المصدر جديدة.",
      connect_gitbook: "اقرأ ملاحظات GitBook",
      footer_auto: "تحديث تلقائي مع GitHub و GitBook",
      footer_source: "السورس",
      lang_toggle: "EN",
      gb_all: "كل الملاحظات",
      gb_writeups: "Write-ups",
      gb_hunting: "Threat Hunting & Detections",
      gb_dfir: "DFIR, SIEM & KQL",
      gb_roadmaps: "Roadmaps & Prep",
    },
  };

  const state = {
    lang: localStorage.getItem("0xmedhat_lang") || "en",
    theme: localStorage.getItem("0xmedhat_theme") || "dark",
    tab: "original",
    language: "ALL",
    search: "",
    gbCategory: "all",
    repos: [],
    overrides: { hidden: [], featured: [], repos: {} },
    gitbookPages: [],
    snapshotAt: null,
  };

  const $ = (sel) => document.querySelector(sel);

  function t(key) {
    return (I18N[state.lang] && I18N[state.lang][key]) || I18N.en[key] || key;
  }

  function applyTheme(theme) {
    state.theme = theme === "light" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", state.theme);
    localStorage.setItem("0xmedhat_theme", state.theme);
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute("content", state.theme === "light" ? "#f6f8fc" : "#060b14");
    }
  }

  function applyLang(lang) {
    state.lang = lang === "ar" ? "ar" : "en";
    document.documentElement.setAttribute("lang", state.lang);
    document.documentElement.setAttribute("dir", state.lang === "ar" ? "rtl" : "ltr");
    localStorage.setItem("0xmedhat_lang", state.lang);

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      el.textContent = t(key);
    });
    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      const key = el.getAttribute("data-i18n-placeholder");
      el.setAttribute("placeholder", t(key));
    });
    const langBtn = $("#langToggle");
    if (langBtn) langBtn.textContent = t("lang_toggle");

    renderLanguageFilters();
    renderProjects();
    renderGitbookTabs();
    renderGitbookNotes();
  }

  function escapeHtml(str) {
    return String(str ?? "")
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#039;");
  }

  function relativeDate(iso) {
    if (!iso) return "";
    const diffMs = Date.now() - new Date(iso).getTime();
    if (Number.isNaN(diffMs)) return "";
    const mins = Math.floor(diffMs / 60000);
    if (mins < 60) {
      return state.lang === "ar" ? `${Math.max(1, mins)} د` : `${Math.max(1, mins)}m ago`;
    }
    const hours = Math.floor(mins / 60);
    if (hours < 24) {
      return state.lang === "ar" ? `${hours} س` : `${hours}h ago`;
    }
    const days = Math.floor(hours / 24);
    if (days < 30) {
      return state.lang === "ar" ? `${days} يوم` : `${days}d ago`;
    }
    const months = Math.floor(days / 30);
    if (months < 12) {
      return state.lang === "ar" ? `${months} شهر` : `${months}mo ago`;
    }
    const years = Math.floor(months / 12);
    return state.lang === "ar" ? `${years} سنة` : `${years}y ago`;
  }

  function normalizeRepo(raw, existingMap = {}) {
    const ov = (state.overrides.repos && state.overrides.repos[raw.name]) || {};
    const prev = existingMap[raw.name] || {};
    const topics = Array.isArray(raw.topics) && raw.topics.length ? raw.topics : prev.topics || [];
    const homepage = raw.homepage || prev.homepage || "";
    const pagesUrl =
      raw.pages_url ||
      (raw.has_pages && raw.name !== `${GITHUB_USER}.github.io`
        ? `https://${GITHUB_USER}.github.io/${raw.name}/`
        : "") ||
      prev.pages_url ||
      "";
    const liveUrl = ov.live_url || homepage || pagesUrl || "";
    const releaseUrl = raw.release_url || prev.release_url || ov.release_url || "";
    const releaseTag = raw.release_tag || prev.release_tag || ov.release_tag || "";

    return {
      name: raw.name,
      html_url: raw.html_url || `https://github.com/${GITHUB_USER}/${raw.name}`,
      description: ov.description || raw.description || prev.description || "",
      description_ar: ov.description_ar || prev.description_ar || "",
      language: raw.language || prev.language || "",
      topics: ov.topics || topics,
      stargazers_count: Number(raw.stargazers_count ?? prev.stargazers_count ?? 0),
      forks_count: Number(raw.forks_count ?? prev.forks_count ?? 0),
      fork: Boolean(raw.fork ?? prev.fork ?? false),
      archived: Boolean(raw.archived ?? prev.archived ?? false),
      pushed_at: raw.pushed_at || prev.pushed_at || "",
      live_url: liveUrl,
      release_url: releaseUrl,
      release_tag: releaseTag,
      featured:
        Boolean(ov.featured) ||
        (Array.isArray(state.overrides.featured) && state.overrides.featured.includes(raw.name)),
    };
  }

  function mergeAndSortRepos(rawList, fallbackList = []) {
    const hiddenSet = new Set([
      GITHUB_USER,
      `${GITHUB_USER}.github.io`,
      ...(state.overrides.hidden || []),
    ]);

    const existingMap = {};
    fallbackList.forEach((r) => {
      existingMap[r.name] = r;
    });

    const merged = rawList
      .filter((r) => r && !r.private && !hiddenSet.has(r.name))
      .map((r) => normalizeRepo(r, existingMap));

    merged.sort((a, b) => {
      if (a.featured !== b.featured) return a.featured ? -1 : 1;
      if (a.fork !== b.fork) return a.fork ? 1 : -1;
      const dateA = new Date(a.pushed_at || 0).getTime();
      const dateB = new Date(b.pushed_at || 0).getTime();
      return dateB - dateA;
    });

    return merged;
  }

  function getTabRepos() {
    if (state.tab === "original") return state.repos.filter((r) => !r.fork);
    if (state.tab === "curated") return state.repos.filter((r) => r.fork);
    return state.repos;
  }

  function updateStats() {
    const original = state.repos.filter((r) => !r.fork).length;
    const curated = state.repos.filter((r) => r.fork).length;
    const totalStars = state.repos.reduce((sum, r) => sum + (r.stargazers_count || 0), 0);

    $("#countOriginal").textContent = String(original);
    $("#countCurated").textContent = String(curated);
    $("#countAll").textContent = String(state.repos.length);

    $("#statOriginal").textContent = String(original);
    $("#statCurated").textContent = String(curated);
    $("#statNotes").textContent = String(state.gitbookPages.length || 0);
    $("#statStars").textContent = String(totalStars);
  }

  function renderLanguageFilters() {
    const container = $("#langFilters");
    if (!container) return;
    const tabRepos = getTabRepos();
    const langs = [...new Set(tabRepos.map((r) => r.language).filter(Boolean))].sort();

    if (state.language !== "ALL" && !langs.includes(state.language)) {
      state.language = "ALL";
    }

    if (!langs.length) {
      container.innerHTML = "";
      return;
    }

    const chips = [
      `<button type="button" class="lang-chip ${state.language === "ALL" ? "active" : ""}" data-lang="ALL">${escapeHtml(t("all_languages"))}</button>`,
      ...langs.map((lang) => {
        const color = LANG_COLORS[lang] || "#22d3ee";
        const active = state.language === lang ? "active" : "";
        return `<button type="button" class="lang-chip ${active}" data-lang="${escapeHtml(lang)}"><span class="lang-dot" style="background:${color}"></span>${escapeHtml(lang)}</button>`;
      }),
    ];
    container.innerHTML = chips.join("");
  }

  function renderProjects() {
    const grid = $("#projectsGrid");
    if (!grid) return;

    const query = state.search.trim().toLowerCase();
    const filtered = getTabRepos().filter((repo) => {
      if (state.language !== "ALL" && repo.language !== state.language) return false;
      if (!query) return true;
      const haystack = [
        repo.name,
        repo.description,
        repo.description_ar,
        repo.language,
        ...(repo.topics || []),
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(query);
    });

    if (!filtered.length) {
      grid.innerHTML = `<div class="empty-state">${escapeHtml(t("no_results"))}</div>`;
      return;
    }

    grid.innerHTML = filtered
      .map((repo) => {
        const desc =
          state.lang === "ar" && repo.description_ar
            ? repo.description_ar
            : repo.description || t("no_desc");
        const langColor = LANG_COLORS[repo.language] || "#22d3ee";

        const badges = [];
        if (repo.live_url) badges.push(`<span class="badge live">Live</span>`);
        if (repo.featured) badges.push(`<span class="badge featured-tag">${escapeHtml(t("featured"))}</span>`);
        if (repo.fork) badges.push(`<span class="badge">${escapeHtml(t("fork_tag"))}</span>`);

        const topicsHtml = (repo.topics || [])
          .slice(0, 5)
          .map((topic) => `<span class="topic-pill">#${escapeHtml(topic)}</span>`)
          .join("");

        const linksHtml = [
          `<a class="card-link" href="${escapeHtml(repo.html_url)}" target="_blank" rel="noopener noreferrer">
            <svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor" aria-hidden="true"><path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z"/></svg>
            ${escapeHtml(t("source_code"))}
          </a>`,
        ];

        if (repo.live_url) {
          linksHtml.unshift(
            `<a class="card-link primary" href="${escapeHtml(repo.live_url)}" target="_blank" rel="noopener noreferrer">
              <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
              ${escapeHtml(t("live_demo"))}
            </a>`
          );
        }

        if (repo.release_url) {
          const label = repo.release_tag ? `${t("release_btn")} ${repo.release_tag}` : t("release_btn");
          linksHtml.push(
            `<a class="card-link primary" href="${escapeHtml(repo.release_url)}" target="_blank" rel="noopener noreferrer">
              <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
              ${escapeHtml(label)}
            </a>`
          );
        }

        return `
          <article class="project-card ${repo.featured ? "featured" : ""}">
            <div class="project-top">
              <div class="project-title-wrap">
                <h3 class="project-title">
                  <a href="${escapeHtml(repo.live_url || repo.html_url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(repo.name)}</a>
                </h3>
              </div>
              <div class="badge-row">${badges.join("")}</div>
            </div>
            <p class="project-desc">${escapeHtml(desc)}</p>
            ${topicsHtml ? `<div class="topic-row">${topicsHtml}</div>` : ""}
            <div class="project-meta">
              ${
                repo.language
                  ? `<span class="meta-item"><span class="lang-dot" style="background:${langColor}"></span>${escapeHtml(repo.language)}</span>`
                  : ""
              }
              <span class="meta-item mono" title="Stars">★ ${repo.stargazers_count}</span>
              ${repo.pushed_at ? `<span class="meta-item">${escapeHtml(t("updated_prefix"))} ${escapeHtml(relativeDate(repo.pushed_at))}</span>` : ""}
            </div>
            <div class="project-links">${linksHtml.join("")}</div>
          </article>
        `;
      })
      .join("");
  }

  function renderGitbookTabs() {
    const container = $("#gitbookTabs");
    if (!container) return;

    const counts = {
      all: state.gitbookPages.length,
      writeups: state.gitbookPages.filter((p) => p.category === "writeups").length,
      hunting: state.gitbookPages.filter((p) => p.category === "hunting").length,
      dfir: state.gitbookPages.filter((p) => p.category === "dfir").length,
      roadmaps: state.gitbookPages.filter((p) => p.category === "roadmaps").length,
    };

    const cats = ["all", "writeups", "hunting", "dfir", "roadmaps"];
    container.innerHTML = cats
      .map(
        (cat) => `
        <button type="button" class="tab-btn ${state.gbCategory === cat ? "active" : ""}" data-gb-cat="${cat}" role="tab" aria-selected="${state.gbCategory === cat}">
          <span>${escapeHtml(t(`gb_${cat}`))}</span>
          <span class="count mono">${counts[cat]}</span>
        </button>`
      )
      .join("");
  }

  function renderGitbookNotes() {
    const grid = $("#gitbookGrid");
    if (!grid) return;

    const list =
      state.gbCategory === "all"
        ? state.gitbookPages
        : state.gitbookPages.filter((p) => p.category === state.gbCategory);

    if (!list.length) {
      grid.innerHTML = `<div class="empty-state">—</div>`;
      return;
    }

    grid.innerHTML = list
      .map((page) => {
        const catLabel = t(`gb_${page.category}`) || page.category;
        return `
          <a class="note-card" href="${escapeHtml(page.url)}" target="_blank" rel="noopener noreferrer">
            <div class="note-top">
              <h3 class="note-title">${escapeHtml(page.title)}</h3>
              <svg class="note-arrow" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <line x1="7" y1="17" x2="17" y2="7"></line>
                <polyline points="7 7 17 7 17 17"></polyline>
              </svg>
            </div>
            ${page.summary ? `<p class="note-summary">${escapeHtml(page.summary)}</p>` : ""}
            <span class="note-cat">${escapeHtml(catLabel)}</span>
          </a>
        `;
      })
      .join("");
  }

  function setSyncStatus(mode, text) {
    const badge = $("#syncStatus");
    const label = $("#syncText");
    if (!badge || !label) return;
    badge.classList.remove("syncing", "error");
    if (mode === "syncing") badge.classList.add("syncing");
    if (mode === "error") badge.classList.add("error");
    label.textContent = text;
  }

  async function fetchJsonSafe(url) {
    try {
      const res = await fetch(url, { cache: "no-store" });
      if (!res.ok) return null;
      return await res.json();
    } catch {
      return null;
    }
  }

  async function syncFromGitHub(force = false) {
    if (!force) {
      try {
        const cached = JSON.parse(localStorage.getItem(CACHE_KEY) || "null");
        if (cached && Array.isArray(cached.repos) && Date.now() - cached.ts < CACHE_TTL_MS) {
          state.repos = mergeAndSortRepos(cached.repos, state.repos);
          updateStats();
          renderLanguageFilters();
          renderProjects();
          setSyncStatus("live", `${t("sync_live")} · ${relativeDate(new Date(cached.ts).toISOString())}`);
          return;
        }
      } catch {
        // ignore bad cache
      }
    }

    setSyncStatus("syncing", t("sync_loading"));
    try {
      const res = await fetch(
        `https://api.github.com/users/${GITHUB_USER}/repos?per_page=100&sort=pushed`,
        {
          cache: "no-store",
          headers: { Accept: "application/vnd.github+json" },
        }
      );
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const liveRepos = await res.json();
      if (!Array.isArray(liveRepos)) throw new Error("Unexpected response");

      localStorage.setItem(CACHE_KEY, JSON.stringify({ ts: Date.now(), repos: liveRepos }));
      state.repos = mergeAndSortRepos(liveRepos, state.repos);
      updateStats();
      renderLanguageFilters();
      renderProjects();
      setSyncStatus("live", t("sync_live"));
    } catch {
      const suffix = state.snapshotAt ? ` · ${relativeDate(state.snapshotAt)}` : "";
      setSyncStatus("error", `${t("sync_error")}${suffix}`);
    }
  }

  function setupScrollReveal() {
    const els = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("visible"));
      return;
    }
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 }
    );
    els.forEach((el) => obs.observe(el));
  }

  function bindEvents() {
    $("#themeToggle")?.addEventListener("click", () => {
      applyTheme(state.theme === "dark" ? "light" : "dark");
    });

    $("#langToggle")?.addEventListener("click", () => {
      applyLang(state.lang === "en" ? "ar" : "en");
    });

    $("#menuToggle")?.addEventListener("click", (e) => {
      const nav = $("#navLinks");
      const open = nav.classList.toggle("open");
      e.currentTarget.setAttribute("aria-expanded", String(open));
    });

    $("#navLinks")?.addEventListener("click", (e) => {
      if (e.target.tagName === "A") {
        $("#navLinks").classList.remove("open");
        $("#menuToggle")?.setAttribute("aria-expanded", "false");
      }
    });

    document.querySelectorAll(".tab-group .tab-btn[data-tab]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.tab = btn.dataset.tab;
        state.language = "ALL";
        document.querySelectorAll(".tab-group .tab-btn[data-tab]").forEach((b) => {
          const active = b.dataset.tab === state.tab;
          b.classList.toggle("active", active);
          b.setAttribute("aria-selected", String(active));
        });
        renderLanguageFilters();
        renderProjects();
      });
    });

    $("#langFilters")?.addEventListener("click", (e) => {
      const chip = e.target.closest(".lang-chip");
      if (!chip) return;
      state.language = chip.dataset.lang;
      renderLanguageFilters();
      renderProjects();
    });

    $("#projectSearch")?.addEventListener("input", (e) => {
      state.search = e.target.value;
      renderProjects();
    });

    $("#gitbookTabs")?.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-gb-cat]");
      if (!btn) return;
      state.gbCategory = btn.dataset.gbCat;
      renderGitbookTabs();
      renderGitbookNotes();
    });

    $("#refreshBtn")?.addEventListener("click", () => {
      localStorage.removeItem(CACHE_KEY);
      syncFromGitHub(true);
    });
  }

  async function init() {
    $("#year").textContent = String(new Date().getFullYear());
    applyTheme(state.theme);
    bindEvents();
    setupScrollReveal();

    // Load local snapshot files in parallel for instant first render
    const [overrides, projectsData, gitbookData] = await Promise.all([
      fetchJsonSafe("data/overrides.json"),
      fetchJsonSafe("data/projects.json"),
      fetchJsonSafe("data/gitbook.json"),
    ]);

    if (overrides) state.overrides = overrides;
    if (projectsData && Array.isArray(projectsData.repos)) {
      state.snapshotAt = projectsData.updated_at || null;
      state.repos = mergeAndSortRepos(projectsData.repos);
    }
    if (gitbookData && Array.isArray(gitbookData.pages)) {
      state.gitbookPages = gitbookData.pages;
    }

    applyLang(state.lang);
    updateStats();

    if (state.snapshotAt) {
      setSyncStatus("live", `${t("sync_snapshot")} · ${relativeDate(state.snapshotAt)}`);
    }

    // Live refresh from GitHub API so brand-new public repos appear immediately
    syncFromGitHub(false);
  }

  document.addEventListener("DOMContentLoaded", init);
})();
