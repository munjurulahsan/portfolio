const root = document.body.dataset.root || "./";
const page = document.body.dataset.page || "home";
document.documentElement.classList.add("js");

// site-wide details: change them here and every page updates
const site = {
    name: "Munjurul Ahsan Munna",
    fullName: "Md. Munjurul Ahsan Munna",
    email: "munjurulahsan@gmail.com",
    phone: "+8801711127303",
    location: "Mirpur, Dhaka, Bangladesh",
    linkedin: "https://www.linkedin.com/in/munjurul-ahsan/",
    x: "https://x.com/munjurul_ahsan",
};

const categoryLabels = {
    design: "UI/UX design",
    ecommerce: "E-commerce",
    landing: "Landing pages",
    web: "Web",
    ml: "Machine learning",
    leadership: "Leadership",
};


// ===== shared components =====
const arrow = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>`;

function navTemplate() {
    const links = [
        ["home", "Home", root],
        ["about", "About", `${root}about/`],
        ["projects", "Projects", `${root}projects/`],
        ["articles", "Articles", `${root}articles/`],
        ["contact", "Contact", `${root}contact/`],
    ];
    return `
    <a class="skip" href="#main">Skip to content</a>
    <header class="nav container">
        <div class="nav-inner">
            <a href="${root}" class="logo" aria-label="Munna, home"><b aria-hidden="true">M</b>Munna</a>
            <nav class="nav-links" id="nav-links" aria-label="Main">
                ${links.map(([key, label, href]) => {
                    const classes = [key === page && "active", key === "contact" && "only-menu"].filter(Boolean).join(" ");
                    return `<a href="${href}" class="${classes}"${key === page ? ' aria-current="page"' : ""}>${label}</a>`;
                }).join("")}
            </nav>
            <div class="nav-end">
                <button class="round theme" id="theme-btn" aria-label="Switch between dark and light">
                    <svg class="moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.500z"/></svg>
                    <svg class="sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.400 1.400M17.600 17.600 19 19M5 19l1.400-1.400M17.600 6.400 19 5"/></svg>
                </button>
                <a href="${root}contact/" class="btn btn-line plain">Contact</a>
                <button class="round menu-btn" id="menu-btn" aria-label="Menu" aria-expanded="false" aria-controls="nav-links"><span></span><span></span></button>
            </div>
        </div>
    </header>`;
}

function footerTemplate() {
    return `
    <footer class="footer">
        <div class="container footer-inner">
            <span>&copy; ${Math.max(2027, new Date().getFullYear())} ${site.fullName}</span>
            <nav aria-label="Footer">
                <a href="${root}about/">About</a>
                <a href="${root}projects/">Projects</a>
                <a href="${root}articles/">Articles</a>
                <a href="${root}contact/">Contact</a>
                <a href="${site.linkedin}" target="_blank" rel="noopener">LinkedIn</a>
                <a href="${site.x}" target="_blank" rel="noopener">X</a>
            </nav>
        </div>
    </footer>`;
}

function contactLines() {
    return `
        <div class="lines">
            <a href="mailto:${site.email}">${site.email}</a>
            <a href="tel:${site.phone}">${site.phone}</a>
            <a href="${site.linkedin}" target="_blank" rel="noopener">LinkedIn: munjurul-ahsan</a>
            <a href="${site.x}" target="_blank" rel="noopener">X: @munjurul_ahsan</a>
            <span>${site.location}, or remote</span>
        </div>`;
}

function ctaTemplate() {
    return `
    <section class="container narrow">
        <div class="card cta" data-reveal>
            <h2>Got an idea?<br>Let's build it together</h2>
            <p>Share a few details and I'll reply with a few questions and the next steps.</p>
            <a href="${root}contact/" class="btn">Start a project ${arrow}</a>
            <span class="pill"><span class="dot"></span>Open to roles and freelance work</span>
            <div class="reach">
                <a href="mailto:${site.email}">${site.email}</a>
                <a href="tel:${site.phone}">${site.phone}</a>
                <a href="${site.linkedin}" target="_blank" rel="noopener">LinkedIn</a>
                <a href="${site.x}" target="_blank" rel="noopener">X</a>
            </div>
        </div>
    </section>`;
}

document.querySelectorAll("[data-component]").forEach(slot => {
    const templates = { nav: navTemplate, footer: footerTemplate, cta: ctaTemplate, contact: contactLines };
    const template = templates[slot.dataset.component];
    if (template) slot.outerHTML = template();
});


// ===== dark and light =====
document.getElementById("theme-btn").addEventListener("click", () => {
    const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    try { localStorage.setItem("theme", next); } catch { /* private window: lasts for this page only */ }
});


// ===== navbar =====
const menuBtn = document.getElementById("menu-btn");
const navLinks = document.getElementById("nav-links");

function setMenu(open) {
    navLinks.classList.toggle("open", open);
    menuBtn.setAttribute("aria-expanded", String(open));
}
menuBtn.addEventListener("click", () => setMenu(!navLinks.classList.contains("open")));
document.addEventListener("keydown", e => {
    if (e.key === "Escape" && navLinks.classList.contains("open")) {
        setMenu(false);
        menuBtn.focus();
    }
});
document.addEventListener("click", e => {
    if (!e.target.closest(".nav")) setMenu(false);
});


// ===== tab title =====
const pageTitle = document.title;
document.addEventListener("visibilitychange", () => {
    document.title = document.visibilityState === "visible" ? pageTitle : site.fullName;
});


// ===== contact form =====
const contactForm = document.getElementById("contact-form");
if (contactForm) {
    contactForm.addEventListener("submit", e => {
        e.preventDefault();
        const data = new FormData(contactForm);
        const lines = [`Name: ${data.get("name")}`, `Email: ${data.get("email")}`];
        if (data.get("type")) lines.push(`Project type: ${data.get("type")}`);
        if (data.get("budget")) lines.push(`Budget: ${data.get("budget")}`);
        lines.push("", data.get("message"));
        const subject = encodeURIComponent(`Portfolio message from ${data.get("name")}`);
        const body = encodeURIComponent(lines.join("\n"));
        window.location.href = `mailto:${site.email}?subject=${subject}&body=${body}`;
        contactForm.reset();
    });
}


// ===== data =====
async function fetchData(name) {
    const response = await fetch(`${root}data/${name}.json`);
    if (!response.ok) throw new Error(`Could not load ${name}.json`);
    return response.json();
}

function escapeHtml(text = "") {
    return String(text).replace(/[&<>"']/g, ch =>
        ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch]));
}

function formatDate(value) {
    const date = new Date(value);
    return isNaN(date) ? value : date.toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" });
}

// skills, grouped
const skillGroups = {
    "Front end": "Responsive, structured pages that hold up from phones to wide desktops.",
    "Programming": "Image classification and data-driven features for web applications.",
    "Design": "Wireframes, interface patterns and graphics before the code starts.",
    "Working together": "Planning, research and support that keep a project moving.",
};

function showSkills(skills) {
    const items = skills.filter(s => s.icon).map(s => `<span><img src="${s.icon}" alt="" width="48" height="48">${escapeHtml(s.name)}</span>`).join("");
    // two copies so the loop is seamless
    document.querySelectorAll(".marquee-track").forEach(track => track.innerHTML = items + items);
    const holder = document.getElementById("skills-list");
    if (!holder) return;
    holder.innerHTML = Object.entries(skillGroups).map(([group, note]) => `
        <div class="card skill-group" data-reveal>
            <div><h3>${group}</h3><p>${note}</p></div>
            <ul class="chips">${skills.filter(s => (s.group || "Working together") === group).map(s => `<li>${escapeHtml(s.name)}</li>`).join("")}</ul>
        </div>`).join("");
}

// projects: "image" is a path inside assets/images
function projectCard(project) {
    const link = project.links && project.links.view !== "#" ? project.links.view : "";
    const tag = link ? "a" : "article";
    const attrs = link ? ` href="${escapeHtml(link)}" target="_blank" rel="noopener"` : "";
    return `
        <${tag} class="card project"${attrs} data-reveal>
            <div class="project-bar">
                <h3>${escapeHtml(project.name)}</h3>
                <span>${escapeHtml(categoryLabels[project.category] || project.category)}</span>
            </div>
            ${project.image ? `<div class="project-media"><img src="${root}assets/images/${project.image}" alt="${escapeHtml(project.imageAlt || project.name)}" loading="lazy"></div>` : ""}
            <p>${escapeHtml(project.desc)}</p>
        </${tag}>`;
}

function showProjects(projects) {
    const grid = document.getElementById("projects-grid");
    if (!grid) return;

    if (page !== "projects") {
        grid.innerHTML = projects.slice(0, 4).map(projectCard).join("");
        return;
    }

    const pageSize = 6;
    let filter = "*";
    let shown = pageSize;
    const filters = document.getElementById("project-filters");
    const more = document.getElementById("projects-more");
    const categories = [...new Set(projects.map(p => p.category))];

    filters.innerHTML = [["*", "All projects"], ...categories.map(c => [c, categoryLabels[c] || c])]
        .map(([value, label]) => `<button class="tab${value === "*" ? " active" : ""}" data-filter="${value}">${label}</button>`)
        .join("");

    function render() {
        const list = projects.filter(p => filter === "*" || p.category === filter);
        grid.innerHTML = list.slice(0, shown).map(projectCard).join("");
        more.hidden = list.length <= shown;
        watch(grid);
    }

    filters.addEventListener("click", e => {
        const button = e.target.closest(".tab");
        if (!button) return;
        filters.querySelectorAll(".tab").forEach(b => b.classList.toggle("active", b === button));
        filter = button.dataset.filter;
        shown = pageSize;
        render();
    });
    more.addEventListener("click", () => {
        shown += pageSize;
        render();
    });
    render();
}

// articles
function articleCard(article) {
    return `
        <a class="card article" href="${root}articles/post.html?slug=${encodeURIComponent(article.slug)}" data-reveal>
            <img src="${root}${article.cover}" alt="" loading="lazy">
            <h3>${escapeHtml(article.title)}</h3>
            <p>${escapeHtml(article.category)}, ${escapeHtml(article.readTime)}</p>
        </a>`;
}

function showArticles(articles) {
    const grid = document.getElementById("articles-grid");
    if (!grid) return;
    const empty = document.getElementById("articles-empty");
    const filters = document.getElementById("article-filters");
    const more = document.getElementById("articles-more");

    if (!articles.length) {
        empty.hidden = false;
        filters.hidden = true;
        return;
    }

    const pageSize = 9;
    let filter = "*";
    let shown = pageSize;
    const categories = [...new Set(articles.map(a => a.category))];
    filters.innerHTML = [["*", "All articles"], ...categories.map(c => [c, c])]
        .map(([value, label]) => `<button class="tab${value === "*" ? " active" : ""}" data-filter="${escapeHtml(value)}">${escapeHtml(label)}</button>`)
        .join("");

    function render() {
        const list = articles.filter(a => filter === "*" || a.category === filter);
        grid.innerHTML = list.slice(0, shown).map(articleCard).join("");
        more.hidden = list.length <= shown;
        watch(grid);
    }

    filters.addEventListener("click", e => {
        const button = e.target.closest(".tab");
        if (!button) return;
        filters.querySelectorAll(".tab").forEach(b => b.classList.toggle("active", b === button));
        filter = button.dataset.filter;
        shown = pageSize;
        render();
    });
    more.addEventListener("click", () => {
        shown += pageSize;
        render();
    });
    render();
}

function showPost(articles) {
    const holder = document.getElementById("post");
    if (!holder) return;
    const slug = new URLSearchParams(location.search).get("slug");
    const article = articles.find(a => a.slug === slug);

    if (!article) {
        holder.innerHTML = `
            <div class="post-head">
                <a href="${root}articles/" class="btn btn-line plain">All articles</a>
                <h1>Article not found</h1>
                <p>This article may have moved. Browse all articles instead.</p>
            </div>`;
        return;
    }

    document.title = `${article.title} | ${site.fullName}`;
    const body = (article.content || []).map(p => `<p>${escapeHtml(p)}</p>`).join("");
    holder.innerHTML = `
        <div class="post-head" data-reveal>
            <a href="${root}articles/" class="btn btn-line plain">All articles</a>
            <h1>${escapeHtml(article.title)}</h1>
            <p>${escapeHtml(article.excerpt)}</p>
            <p>${site.fullName}, ${formatDate(article.date)}. ${escapeHtml(article.readTime)}.</p>
        </div>
        <div class="post-cover" data-reveal><img src="${root}${article.cover}" alt="" /></div>
        <div class="post-body" data-reveal>${body}</div>`;

    const related = articles.filter(a => a.slug !== slug).slice(0, 3);
    if (related.length) {
        document.getElementById("related").hidden = false;
        document.getElementById("related-grid").innerHTML = related.map(articleCard).join("");
    }
}

// testimonials
function showTestimonials(items) {
    const section = document.getElementById("testimonials");
    if (!section || !items.length) return;
    section.hidden = false;
    document.getElementById("testimonials-grid").innerHTML = items.map(t => `
        <figure class="card" data-reveal>
            <blockquote>${escapeHtml(t.quote)}</blockquote>
            <figcaption>${escapeHtml(t.name)}, ${escapeHtml(t.role)}</figcaption>
        </figure>`).join("");
}

// pricing
function showPricing(plans) {
    const section = document.getElementById("pricing");
    if (!section || !plans.length) return;
    section.hidden = false;
    document.getElementById("pricing-grid").innerHTML = plans.map(plan => `
        <div class="card plan${plan.featured ? " featured" : ""}" data-reveal>
            <h3>${escapeHtml(plan.name)}</h3>
            <p>${escapeHtml(plan.description)}</p>
            <p class="plan-price">${escapeHtml(plan.price)} ${escapeHtml(plan.currency || "")}</p>
            <ul>${(plan.features || []).map(f => `<li>${escapeHtml(f)}</li>`).join("")}</ul>
            <a href="${root}contact/" class="btn plain">${escapeHtml(plan.cta || "Start a project")}</a>
        </div>`).join("");
}

// questions
function showFaq(items) {
    const list = document.getElementById("faq-list");
    if (!list) return;
    list.innerHTML = items.map(item => `
        <details class="faq-item">
            <summary>${escapeHtml(item.question)}</summary>
            <p>${escapeHtml(item.answer)}</p>
        </details>`).join("");
}


// ===== entrances =====
// the tall top margin also shows anything a fast scroll has already passed
const seen = "IntersectionObserver" in window && new IntersectionObserver(entries => {
    let order = 0;
    entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.style.setProperty("--d", `${order++ * 60}ms`);
        entry.target.classList.add("in");
        seen.unobserve(entry.target);
    });
}, { rootMargin: "100000px 0px -8% 0px" });

function watch(scope) {
    scope.querySelectorAll("[data-reveal]:not(.in)").forEach(el => {
        if (seen) seen.observe(el);
        else el.classList.add("in");
    });
}


// ===== load only the data this page uses =====
const loaders = {
    skills: showSkills,
    projects: showProjects,
    articles: data => {
        showArticles(data);
        showPost(data);
    },
    testimonials: showTestimonials,
    pricing: showPricing,
    faq: showFaq,
};

watch(document);
const needed = (document.body.dataset.load || "").split(/\s+/).filter(Boolean);
Promise.allSettled(needed.map(name => fetchData(name).then(loaders[name])))
    .then(results => {
        results.filter(r => r.status === "rejected").forEach(r => console.error(r.reason));
        watch(document);
        // content above may have grown, so settle on the linked section again
        const target = location.hash.length > 1 && document.getElementById(location.hash.slice(1));
        if (target) target.scrollIntoView();
    });
