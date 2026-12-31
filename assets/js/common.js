/* Shared behaviour for every page: data loading, navigation, footer, cards, scroll effects. */
const Site = (function () {
    const root = document.documentElement.dataset.root || './';
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const esc = value => String(value == null ? '' : value).replace(/[&<>"']/g, c =>
        ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

    async function load(name) {
        const response = await fetch(`${root}data/${name}.json`);
        if (!response.ok) throw new Error(`${name}.json: HTTP ${response.status}`);
        return response.json();
    }

    function showLoadError(container, error) {
        console.error(error);
        if (container) container.innerHTML = '<p class="load-error">This content could not be loaded. Please refresh the page.</p>';
    }

    const external = url => /^https?:/.test(url) ? ' target="_blank" rel="noopener noreferrer"' : '';

    /* ---------- project cards (home page and projects page) ---------- */
    function projectCover(project, eager) {
        return project.image
            ? `<img draggable="false" src="${root}assets/images/projects/${esc(project.image)}" alt="${esc(project.imageAlt || project.name)}" width="1000" height="625"${eager ? '' : ' loading="lazy"'} />`
            : `<div class="cover" aria-hidden="true"><i class="${esc(project.icon)}"></i><span>${esc(project.domain)}</span></div>`;
    }

    function projectCard(project) {
        const demo = (project.links || []).find(link => link.type === 'demo');
        return `
        <article class="box tilt">
          ${projectCover(project)}
          <span class="status">${esc(project.status)}</span>
          <div class="content">
            <div class="tag"><h3>${esc(project.name)}</h3></div>
            <div class="desc">
              <p>${esc(project.summary)}</p>
              ${project.role ? `<p class="role">${esc(project.role)}</p>` : ''}
              <div class="btns">
                <a href="${root}projects/detail.html?id=${encodeURIComponent(project.id)}" class="btn" aria-label="Details: ${esc(project.name)}"><i class="fas fa-info-circle"></i> Details</a>
                ${demo ? `<a href="${esc(demo.url)}" class="btn"${external(demo.url)} aria-label="${esc(demo.label)}: ${esc(project.name)}">${esc(demo.label)} <i class="fas fa-eye"></i></a>` : ''}
              </div>
            </div>
          </div>
        </article>`;
    }

    /* Cards slide open on hover. Touch screens have no hover, so the card in the middle of the screen opens. */
    function openCardsOnTouch(cards) {
        if (!window.matchMedia('(hover: none)').matches || !('IntersectionObserver' in window)) return;
        const observer = new IntersectionObserver(entries => entries.forEach(entry =>
            entry.target.classList.toggle('is-open', entry.isIntersecting)), { rootMargin: '-45% 0px -45% 0px' });
        cards.forEach(card => observer.observe(card));
    }

    function tilt(selector) {
        if (window.VanillaTilt && !reducedMotion) VanillaTilt.init(document.querySelectorAll(selector), { max: 15 });
    }

    /* ---------- timeline (home page and experience page) ---------- */
    function timeline(items, detailed) {
        return items.map((item, index) => `
        <div class="container ${index % 2 ? 'left' : 'right'}">
          <div class="content">
            <div class="tag"><h3>${esc(item.organization)}</h3></div>
            <div class="desc">
              <h4>${esc(item.role)}</h4>
              ${item.period ? `<p class="period">${esc(item.period)}</p>` : ''}
              <p>${esc(item.summary)}</p>
              ${detailed && item.points ? `<ul>${item.points.map(point => `<li>${esc(point)}</li>`).join('')}</ul>` : ''}
            </div>
          </div>
        </div>`).join('');
    }

    /* ---------- scroll reveal ---------- */
    let revealer = null;
    function reveal(selector, options) {
        if (!window.ScrollReveal || reducedMotion || !document.querySelector(selector)) return;
        revealer = revealer || ScrollReveal({ origin: 'top', distance: '80px', duration: 1000, reset: true });
        revealer.reveal(selector, options);
    }
    /* Elements waiting for their animation are invisible and cannot take focus,
       so everything is shown as soon as the visitor navigates with the keyboard. */
    document.addEventListener('keydown', event => {
        if (event.key === 'Tab' && revealer) { revealer.destroy(); revealer = null; }
    }, true);

    /* ---------- footer ---------- */
    function renderFooter(profile) {
        const footer = document.querySelector('.footer');
        if (!footer) return;
        const quick = [['home', 'Home'], ['about', 'About'], ['skills', 'Skills'], ['education', 'Education'], ['projects', 'Projects'],
            ['research', 'Research'], ['experience', 'Experience'], ['awards', 'Awards'], ['contact', 'Contact']];
        const home = document.body.dataset.page === 'home' ? '' : root;
        footer.innerHTML = `
        <div class="box-container">
          <div class="box">
            <h2>${esc(profile.name)}</h2>
            <p>${esc(profile.footer.text)}</p>
          </div>
          <div class="box quick">
            <h2>Quick Links</h2>
            ${quick.map(([id, label]) => `<a href="${home}#${id}"><i class="fas fa-chevron-circle-right"></i> ${label}</a>`).join('')}
          </div>
          <div class="box">
            <h2>Contact Info</h2>
            <p><i class="fas fa-envelope"></i>${esc(profile.email)}</p>
            <p><i class="fas fa-map-marked-alt"></i>${esc(profile.location)}</p>
            <div class="share">
              ${profile.social.map(s => `<a href="${esc(s.url)}" class="${esc(s.icon)}" aria-label="${esc(s.label)}"${external(s.url)}></a>`).join('')}
            </div>
          </div>
        </div>`;
    }

    /* ---------- navigation, scroll-to-top ---------- */
    const menu = document.getElementById('menu');
    const navbar = document.querySelector('.navbar');
    const scrollTop = document.getElementById('scroll-top');

    function setMenu(open) {
        if (!menu) return;
        menu.classList.toggle('fa-times', open);
        menu.setAttribute('aria-expanded', String(open));
        navbar.classList.toggle('nav-toggle', open);
    }
    if (menu) {
        menu.addEventListener('click', () => setMenu(!navbar.classList.contains('nav-toggle')));
        navbar.addEventListener('click', event => { if (event.target.closest('a')) setMenu(false); });
        document.addEventListener('keydown', event => {
            if (event.key === 'Escape' && navbar.classList.contains('nav-toggle')) { setMenu(false); menu.focus(); }
        });
    }

    function onScroll() {
        if (scrollTop) scrollTop.classList.toggle('active', window.scrollY > 60);
        if (document.body.dataset.page !== 'home') return;
        const sections = [...document.querySelectorAll('section[id]')];
        const atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
        const current = atEnd ? sections[sections.length - 1]
            : sections.filter(section => section.getBoundingClientRect().top <= 200).pop() || sections[0];
        navbar.querySelectorAll('a').forEach(link => {
            const active = link.getAttribute('href') === `#${current.id}`;
            link.classList.toggle('active', active);
            if (active) link.setAttribute('aria-current', 'true'); else link.removeAttribute('aria-current');
        });
    }
    let lastY = window.scrollY;
    window.addEventListener('scroll', () => {
        if (Math.abs(window.scrollY - lastY) > 40) { setMenu(false); lastY = window.scrollY; }
        onScroll();
    }, { passive: true });
    window.addEventListener('load', onScroll);

    const profile = load('profile');
    profile.then(renderFooter).catch(error => console.error(error));

    return { root, reducedMotion, esc, load, profile, external, showLoadError, projectCover, projectCard, openCardsOnTouch, tilt, timeline, reveal, onScroll };
})();
