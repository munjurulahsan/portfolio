const root = document.body.dataset.root || "./";
const page = document.body.dataset.page || "home";
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const hasGsap = typeof window.gsap !== "undefined" && typeof window.ScrollTrigger !== "undefined";
const animate = hasGsap && !reduceMotion;

// site-wide details — change them here and every page updates
const site = {
    name: "Munna",
    fullName: "Md. Munjurul Ahsan Munna",
    tagline: "Building fast, responsive websites with clarity, intention and thoughtful execution.",
    email: "munjurulahsan@gmail.com",
    phone: "+8801711127303",
    location: "Mirpur, Dhaka, Bangladesh",
    linkedin: "https://www.linkedin.com/in/munjurul-ahsan/",
};

const categoryLabels = {
    design: "UI/UX Design",
    web: "Web",
    ml: "Machine Learning",
    leadership: "Leadership",
};

const tints = [
    "linear-gradient(160deg, #f6d5cb, #f4f4f5 70%)",
    "linear-gradient(160deg, #27272a, #3f3f46)",
    "linear-gradient(160deg, #1f3b2d, #2f5741)",
    "linear-gradient(160deg, #18181b, #2e2e33)",
    "linear-gradient(160deg, #e9d5ff, #c4b5fd)",
    "linear-gradient(160deg, #e4e4e7, #f4f4f5)",
];

const arrow = '<i class="ph ph-arrow-up-right"></i>';


// ===== shared components =====
function navTemplate() {
    const links = [
        ["home", "Home", root],
        ["about", "About", `${root}about/`],
        ["projects", "Projects", `${root}projects/`],
        ["articles", "Articles", `${root}articles/`],
        ["contact", "Contact", `${root}contact/`],
    ];
    return `
    <header class="nav">
        <div class="container nav-inner">
            <a href="${root}" class="logo"><span class="logo-mark">M</span>${site.name}</a>
            <nav class="nav-links" id="nav-links">
                ${links.map(([key, label, href]) =>
                    `<a href="${href}"${key === page ? ' class="active"' : ""}>${label}</a>`).join("")}
                <a href="${root}contact/" class="btn btn-dark nav-cta-mobile">Let's talk ${arrow}</a>
            </nav>
            <a href="${root}contact/" class="btn btn-dark btn-sm nav-cta">Let's talk ${arrow}</a>
            <button class="menu-btn" id="menu-btn" aria-label="Open menu" aria-expanded="false"><span></span><span></span></button>
        </div>
    </header>`;
}

function footerTemplate() {
    return `
    <footer class="footer">
        <div class="container">
            <div class="footer-card">
                <div class="footer-top">
                    <div class="footer-brand">
                        <a href="${root}" class="logo"><span class="logo-mark">M</span>${site.name}</a>
                        <p>${site.tagline}</p>
                    </div>
                    <div class="footer-col">
                        <h4>Pages</h4>
                        <a href="${root}">Home</a>
                        <a href="${root}about/">About</a>
                        <a href="${root}projects/">Projects</a>
                        <a href="${root}articles/">Articles</a>
                        <a href="${root}contact/">Contact</a>
                    </div>
                    <div class="footer-col">
                        <h4>Social</h4>
                        <a href="${site.linkedin}" target="_blank">LinkedIn</a>
                        <a href="mailto:${site.email}">Email</a>
                        <a href="tel:${site.phone}">Phone</a>
                    </div>
                </div>
                <div class="footer-bottom">
                    <span>&copy; ${new Date().getFullYear()} ${site.fullName}</span>
                    <span>${site.location}</span>
                </div>
            </div>
        </div>
    </footer>
    <a href="#top" aria-label="Scroll to top" class="scroll-top" id="scroll-top"><i class="ph ph-arrow-up"></i></a>`;
}

function ctaTemplate() {
    return `
    <section class="section">
        <div class="container">
            <div class="cta-card" data-reveal>
                <div class="cta-main">
                    <span class="pill">Start a project</span>
                    <h2>Let's build something useful together</h2>
                    <p>Have a website, web app or idea in mind? Share a few details and let's shape the next step.</p>
                    <div class="btn-row">
                        <a href="${root}contact/" class="btn btn-dark">Get in touch</a>
                        <a href="${root}projects/" class="btn btn-light">View projects</a>
                    </div>
                    <div class="cta-tags"><span>Websites</span><span>Web apps</span><span>Machine learning</span></div>
                </div>
                <div class="cta-dark dark-surface">
                    <span class="round-icon">${arrow}</span>
                    <h3>Available for new projects</h3>
                    <p>Open to roles, freelance work and collaborations</p>
                    <ul class="info-list">
                        <li><span class="info-icon"><i class="ph ph-envelope-simple"></i></span><div><small>Email</small><a href="mailto:${site.email}">${site.email}</a></div></li>
                        <li><span class="info-icon"><i class="ph ph-map-pin"></i></span><div><small>Location</small>${site.location}</div></li>
                        <li><span class="info-icon"><i class="ph ph-phone"></i></span><div><small>Phone</small><a href="tel:${site.phone}">${site.phone}</a></div></li>
                    </ul>
                </div>
            </div>
        </div>
    </section>`;
}

document.querySelectorAll("[data-component]").forEach(slot => {
    const templates = { nav: navTemplate, footer: footerTemplate, cta: ctaTemplate };
    const template = templates[slot.dataset.component];
    if (template) slot.outerHTML = template();
});


// ===== smooth scrolling =====
let lenis = null;
if (typeof window.Lenis !== "undefined" && !reduceMotion) {
    lenis = new Lenis({ lerp: 0.1 });
    if (hasGsap) {
        lenis.on("scroll", ScrollTrigger.update);
        gsap.ticker.add(time => lenis.raf(time * 1000));
        gsap.ticker.lagSmoothing(0);
    } else {
        const raf = time => {
            lenis.raf(time);
            requestAnimationFrame(raf);
        };
        requestAnimationFrame(raf);
    }
}

function scrollToTarget(target) {
    if (lenis) {
        lenis.scrollTo(target, { offset: -88, duration: 1.2 });
    } else {
        const top = target.getBoundingClientRect().top + window.scrollY - 88;
        window.scrollTo({ top, behavior: reduceMotion ? "auto" : "smooth" });
    }
}

document.addEventListener("click", e => {
    const link = e.target.closest('a[href^="#"]');
    if (!link) return;
    const hash = link.getAttribute("href");
    const target = hash === "#top" ? document.body : document.querySelector(hash);
    if (!target) return;
    e.preventDefault();
    closeMenu();
    scrollToTarget(target);
});


// ===== navbar =====
const nav = document.querySelector(".nav");
const menuBtn = document.getElementById("menu-btn");
const navLinks = document.getElementById("nav-links");
const scrollTopBtn = document.getElementById("scroll-top");

function closeMenu() {
    navLinks.classList.remove("open");
    menuBtn.setAttribute("aria-expanded", "false");
}

menuBtn.addEventListener("click", () => {
    const open = navLinks.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", String(open));
});

function onScroll() {
    nav.classList.toggle("scrolled", window.scrollY > 20);
    scrollTopBtn.classList.toggle("active", window.scrollY > 600);
}
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();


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


// ===== FAQ accordion =====
function bindFaq(container) {
    container.querySelectorAll(".faq-q").forEach(button => {
        button.addEventListener("click", () => {
            const item = button.closest(".faq-item");
            const open = item.classList.toggle("open");
            button.setAttribute("aria-expanded", String(open));
        });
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

// marquee + skills
function showSkills(skills) {
    const track = document.getElementById("marquee-track");
    if (!track) return;
    const items = skills.map(skill => `
        <span class="marquee-item"><img src="${skill.icon}" alt="" loading="lazy" />${escapeHtml(skill.name)}</span>`).join("");
    // two copies so the loop is seamless
    track.innerHTML = items + items;
}

// projects
function projectCard(project, i) {
    const hasLink = project.links && project.links.view && project.links.view !== "#";
    const href = page === "home" ? `${root}projects/` : hasLink ? project.links.view : "";
    const tag = href ? "a" : "article";
    const attrs = href ? ` href="${href}"${hasLink && page !== "home" ? ' target="_blank"' : ""}` : "";
    return `
        <${tag} class="project" data-category="${project.category}"${attrs} data-reveal>
            <div class="project-media" style="--tint: ${tints[i % tints.length]}">
                <img src="${root}assets/images/projects/${project.image}.png" alt="${escapeHtml(project.name)}" loading="lazy" draggable="false" />
            </div>
            <div class="project-body">
                <div>
                    <h3>${escapeHtml(project.name)}</h3>
                    <span class="tag">${categoryLabels[project.category] || project.category}</span>
                </div>
                ${href ? `<span class="project-arrow">${arrow}</span>` : ""}
            </div>
        </${tag}>`;
}

function showProjects(projects) {
    const grid = document.getElementById("projects-grid");
    if (!grid) return;

    if (page !== "projects") {
        grid.innerHTML = projects.slice(0, 6).map(projectCard).join("");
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
        if (hasGsap) {
            gsap.set(grid.children, { opacity: 1, y: 0 });
            ScrollTrigger.refresh();
        }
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
        <a class="article" href="${root}articles/post.html?slug=${encodeURIComponent(article.slug)}" data-reveal>
            <div class="article-media">
                <img src="${root}${article.cover}" alt="" loading="lazy" draggable="false" />
            </div>
            <div class="article-body">
                <span class="meta">${escapeHtml(article.category)}<i></i>${escapeHtml(article.readTime)}</span>
                <h3>${escapeHtml(article.title)}</h3>
            </div>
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
        if (hasGsap) {
            gsap.set(grid.children, { opacity: 1, y: 0 });
            ScrollTrigger.refresh();
        }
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
                <a href="${root}articles/" class="pill pill-btn"><i class="ph ph-arrow-left"></i> All articles</a>
                <h1>Article not found</h1>
                <p>This article may have moved. Browse all articles instead.</p>
            </div>`;
        return;
    }

    document.title = `${article.title} | ${site.fullName}`;
    const body = (article.content || []).map(p => `<p>${escapeHtml(p)}</p>`).join("");
    holder.innerHTML = `
        <div class="post-head" data-reveal>
            <a href="${root}articles/" class="pill pill-btn"><i class="ph ph-arrow-left"></i> All articles</a>
            <h1>${escapeHtml(article.title)}</h1>
            <p>${escapeHtml(article.excerpt)}</p>
            <div class="post-meta">
                <img src="${root}assets/images/munna-formal.jpg" alt="" />
                <span>${site.fullName}</span><i></i>
                <span>${escapeHtml(article.category)}</span><i></i>
                <span>${escapeHtml(article.readTime)}</span><i></i>
                <span>${formatDate(article.date)}</span>
            </div>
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
    document.getElementById("testimonials-grid").innerHTML = items.map((t, i) => `
        <figure class="card testimonial${i === 0 ? " dark-surface" : ""}" data-reveal>
            ${i === 0 ? '<span class="stars"><i class="ph-fill ph-star"></i><i class="ph-fill ph-star"></i><i class="ph-fill ph-star"></i><i class="ph-fill ph-star"></i><i class="ph-fill ph-star"></i></span>' : ""}
            <blockquote>${escapeHtml(t.quote)}</blockquote>
            <figcaption>
                ${t.avatar ? `<img src="${root}${t.avatar}" alt="" />` : `<span class="avatar-fallback">${escapeHtml(t.name.charAt(0))}</span>`}
                <div><strong>${escapeHtml(t.name)}</strong><span>${escapeHtml(t.role)}</span></div>
            </figcaption>
        </figure>`).join("");
}

// pricing
function showPricing(plans) {
    const section = document.getElementById("pricing");
    if (!section || !plans.length) return;
    section.hidden = false;
    document.getElementById("pricing-grid").innerHTML = plans.map(plan => `
        <div class="card plan${plan.featured ? " dark-surface" : ""}" data-reveal>
            <span class="feature-icon"><i class="ph ph-${plan.featured ? "crown-simple" : "code"}"></i></span>
            <h3>${escapeHtml(plan.name)}</h3>
            <p>${escapeHtml(plan.description)}</p>
            <div class="plan-price"><strong>${escapeHtml(plan.price)}</strong><span>${escapeHtml(plan.currency || "")}</span></div>
            <a href="${root}contact/" class="btn ${plan.featured ? "btn-white" : "btn-dark"} btn-block">${escapeHtml(plan.cta || "Start a project")}</a>
            <div class="plan-features">
                <h4>Included</h4>
                <ul>${(plan.features || []).map(f => `<li><i class="ph ph-check"></i>${escapeHtml(f)}</li>`).join("")}</ul>
            </div>
        </div>`).join("");
}

// FAQ
function showFaq(items) {
    const list = document.getElementById("faq-list");
    if (!list || !items.length) return;
    list.innerHTML = items.map((item, i) => `
        <div class="faq-item" data-reveal>
            <button class="faq-q" aria-expanded="false" aria-controls="faq-a-${i}">
                <span>${escapeHtml(item.question)}</span><i class="ph ph-plus"></i>
            </button>
            <div class="faq-a" id="faq-a-${i}"><div><p>${escapeHtml(item.answer)}</p></div></div>
        </div>`).join("");
    bindFaq(list);
}


// ===== services: auto-cycling active item =====
const serviceItems = document.querySelectorAll(".service-item");
if (serviceItems.length) {
    let current = 0;
    let timer = null;
    const setActive = index => {
        current = index;
        serviceItems.forEach((item, i) => item.classList.toggle("active", i === index));
        document.querySelectorAll(".stack-layer").forEach((layer, i) => layer.classList.toggle("lift", i === index));
    };
    const start = () => {
        if (reduceMotion) return;
        timer = setInterval(() => setActive((current + 1) % serviceItems.length), 3500);
    };
    serviceItems.forEach((item, i) => {
        item.addEventListener("mouseenter", () => {
            clearInterval(timer);
            setActive(i);
        });
        item.addEventListener("mouseleave", start);
    });
    setActive(0);
    start();
}


// ===== animations =====
function splitWords(el) {
    [...el.childNodes].forEach(node => {
        if (node.nodeType === Node.TEXT_NODE) {
            const frag = document.createDocumentFragment();
            node.textContent.split(/(\s+)/).forEach(part => {
                if (!part) return;
                if (/^\s+$/.test(part)) {
                    frag.appendChild(document.createTextNode(" "));
                } else {
                    const word = document.createElement("span");
                    word.className = "word";
                    word.innerHTML = `<span>${part}</span>`;
                    frag.appendChild(word);
                }
            });
            node.replaceWith(frag);
        } else if (node.nodeType === Node.ELEMENT_NODE) {
            splitWords(node);
        }
    });
}

function countUp(el) {
    const target = parseFloat(el.dataset.count);
    const decimals = parseInt(el.dataset.decimals || "0", 10);
    const state = { value: 0 };
    gsap.to(state, {
        value: target,
        duration: 1.6,
        ease: "power3.out",
        onUpdate: () => el.textContent = state.value.toFixed(decimals),
    });
}

function initIntro() {
    if (!animate) return;
    const tl = gsap.timeline({ defaults: { ease: "expo.out" } });
    document.querySelectorAll("[data-split]").forEach(title => {
        splitWords(title);
        tl.from(title.querySelectorAll(".word > span"), { yPercent: 110, duration: 1.2, stagger: 0.06 }, 0);
    });

    if (document.querySelector(".hero")) {
        tl.from(".hero-visual img", { y: 60, opacity: 0, duration: 1.4 }, 0.1)
            .from(".hero .hero-sub, .hero .hero-btns, .hero .hero-stats", { y: 24, opacity: 0, duration: 1, stagger: 0.1 }, 0.35)
            .from(".hero-float", { y: 30, opacity: 0, scale: 0.96, duration: 1 }, 0.7)
            .from(".marquee", { opacity: 0, duration: 1 }, 0.9);
        document.querySelectorAll(".hero [data-count]").forEach(el => tl.add(() => countUp(el), 0.5));

        gsap.to(".hero-visual img", {
            yPercent: 8,
            ease: "none",
            scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true },
        });
    }
}

function initReveals() {
    if (!animate) return;
    gsap.registerPlugin(ScrollTrigger);

    const items = gsap.utils.toArray("[data-reveal]").filter(el => !el.closest(".hero"));
    gsap.set(items, { y: 40, opacity: 0 });
    ScrollTrigger.batch(items, {
        start: "top 92%",
        once: true,
        onEnter: batch => gsap.to(batch, {
            y: 0,
            opacity: 1,
            duration: 1,
            ease: "expo.out",
            stagger: 0.08,
            overwrite: true,
        }),
    });

    gsap.utils.toArray("[data-count]").filter(el => !el.closest(".hero")).forEach(el => {
        ScrollTrigger.create({ trigger: el, start: "top 92%", once: true, onEnter: () => countUp(el) });
    });
}

initIntro();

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

// only load the data this page actually uses
const needed = (document.body.dataset.load || "").split(/\s+/).filter(Boolean);
Promise.allSettled(needed.map(name => fetchData(name).then(loaders[name])))
    .then(() => {
        initReveals();
        if (hasGsap) ScrollTrigger.refresh();
    });
