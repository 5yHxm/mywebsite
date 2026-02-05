const copy = {
  zh: {
    "meta.title": "黄玺铭 | 大模型应用工程师",
    "brand.name": "黄玺铭",
    "nav.about": "关于",
    "nav.skills": "技能",
    "nav.projects": "项目",
    "nav.education": "教育",
    "nav.contact": "联系",
    "nav.lang": "中文",
    "hero.eyebrow": "求职 · 实习/全职",
    "hero.title": "大模型应用工程师",
    "hero.subtitle": "西安 · 可远程",
    "hero.summary": "数学背景 + 工程落地，专注 Agent 应用开发。",
    "hero.resume": "下载简历",
    "hero.email": "邮箱联系",
    "about.title": "关于我",
    "about.body": "在此放置双语个人简介。",
    "skills.title": "技能",
    "skills.item1": "LLM",
    "skills.item2": "RAG",
    "skills.item3": "向量数据库",
    "skills.item4": "LangChain / LlamaIndex",
    "skills.item5": "工具调用",
    "skills.item6": "Python / Node",
    "projects.title": "项目",
    "projects.project1.title": "企业知识库 RAG + Agent 助手",
    "projects.project1.desc": "在此放置项目简介。",
    "projects.project1.point1": "向量检索 + 重排优化",
    "projects.project1.point2": "Agent 任务规划与工具调用",
    "education.title": "教育经历",
    "education.body": "西安电子科技大学 · 数学与应用数学 · 硕士（预计 2027 年 6 月毕业）",
    "contact.title": "联系方式",
    "contact.body": "邮箱：hxmcueb@163.com",
    "contact.copy": "复制邮箱",
    "contact.copied": "已复制",
    "footer.text": "开放实习与全职机会 · 2026",
  },
  en: {
    "meta.title": "Ximing Huang | LLM Application Engineer",
    "brand.name": "Ximing Huang",
    "nav.about": "About",
    "nav.skills": "Skills",
    "nav.projects": "Projects",
    "nav.education": "Education",
    "nav.contact": "Contact",
    "nav.lang": "EN",
    "hero.eyebrow": "Job Seeking · Internship/Full-time",
    "hero.title": "LLM Application Engineer",
    "hero.subtitle": "Xi'an · Remote-friendly",
    "hero.summary": "Mathematics background plus engineering delivery, focused on Agent apps.",
    "hero.resume": "Resume",
    "hero.email": "Email",
    "about.title": "About",
    "about.body": "Add a short bilingual summary here.",
    "skills.title": "Skills",
    "skills.item1": "LLM",
    "skills.item2": "RAG",
    "skills.item3": "Vector Databases",
    "skills.item4": "LangChain / LlamaIndex",
    "skills.item5": "Tool Calling",
    "skills.item6": "Python / Node",
    "projects.title": "Projects",
    "projects.project1.title": "Enterprise Knowledge Base RAG + Agent Assistant",
    "projects.project1.desc": "Add a concise project summary here.",
    "projects.project1.point1": "Vector retrieval + reranking",
    "projects.project1.point2": "Agent planning and tool calling",
    "education.title": "Education",
    "education.body": "Xidian University · M.S. in Applied Mathematics (Expected Jun 2027)",
    "contact.title": "Contact",
    "contact.body": "Email: hxmcueb@163.com",
    "contact.copy": "Copy email",
    "contact.copied": "Copied",
    "footer.text": "Open to internships and full-time · 2026",
  },
};

const elements = document.querySelectorAll("[data-i18n]");
const langToggle = document.querySelector(".lang-toggle");
const nav = document.querySelector(".nav");
const copyButton = document.querySelector("#contact .btn");
const emailAddress = "hxmcueb@163.com";

const getDefaultLang = () => {
  const stored = localStorage.getItem("lang");
  if (stored === "zh" || stored === "en") {
    return stored;
  }
  return navigator.language && navigator.language.toLowerCase().startsWith("en")
    ? "en"
    : "zh";
};

let currentLang = getDefaultLang();

const applyLang = (lang) => {
  const dict = copy[lang];
  elements.forEach((el) => {
    const key = el.dataset.i18n;
    if (dict[key]) {
      el.textContent = dict[key];
    }
  });
  document.title = dict["meta.title"] || document.title;
  document.documentElement.lang = lang;
  localStorage.setItem("lang", lang);
};

applyLang(currentLang);

if (langToggle) {
  langToggle.addEventListener("click", () => {
    currentLang = currentLang === "zh" ? "en" : "zh";
    applyLang(currentLang);
  });
}

if (copyButton) {
  copyButton.addEventListener("click", async () => {
    const label = copy[currentLang]["contact.copy"];
    const successLabel = copy[currentLang]["contact.copied"];
    try {
      await navigator.clipboard.writeText(emailAddress);
      copyButton.textContent = successLabel;
    } catch (error) {
      const textarea = document.createElement("textarea");
      textarea.value = emailAddress;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
      copyButton.textContent = successLabel;
    }
    setTimeout(() => {
      copyButton.textContent = label;
    }, 1600);
  });
}

const updateNavShadow = () => {
  if (!nav) return;
  nav.classList.toggle("scrolled", window.scrollY > 10);
};

updateNavShadow();
window.addEventListener("scroll", updateNavShadow);
