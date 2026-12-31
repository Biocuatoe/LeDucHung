/* Home page. Content comes from the JSON files in /data; see docs/MAINTENANCE.md. */
(async function () {
    const $id = id => document.getElementById(id);
    const { esc, root } = Site;

    /* ---------- profile: typing effect, social links, CV button ---------- */
    async function showProfile() {
        const profile = await Site.profile;
        const target = document.querySelector('.typing-text');
        if (window.Typed && !Site.reducedMotion) {
            target.textContent = '';
            new Typed('.typing-text', { strings: profile.typing, contentType: 'text', loop: true, typeSpeed: 50, backSpeed: 25, backDelay: 900 });
        }
        document.querySelector('.social-icons').innerHTML = profile.social.map(s =>
            `<li><a class="${esc(s.class)}" aria-label="${esc(s.label)}" href="${esc(s.url)}"${Site.external(s.url)}><i class="${esc(s.icon)}"></i></a></li>`).join('');
        if (profile.cv && profile.cv.url) {
            document.querySelectorAll('.cv-link').forEach(link => {
                link.href = profile.cv.url;
                link.target = '_blank';
                link.rel = 'noopener noreferrer';
                link.hidden = false;
            });
        }
        const form = $id('contact-form');
        form.addEventListener('submit', event => {
            event.preventDefault();
            const data = new FormData(form);
            const body = `${data.get('message')}\n\n${data.get('name')}\n${data.get('email')}`;
            window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(data.get('subject'))}&body=${encodeURIComponent(body)}`;
            $id('form-status').textContent = `Your email app should open with the message ready to send. If it does not, write to ${profile.email}.`;
        });
    }

    async function showSkills() {
        const groups = await Site.load('skills');
        $id('skillsContainer').innerHTML = groups.map(group => {
            const skills = group.skills.filter(skill => skill.publish !== false);
            return !skills.length ? '' : `
            <h3 class="group">${esc(group.category)}</h3>
            <div class="row">${skills.map(skill => `
              <div class="bar"><div class="info">
                ${skill.image ? `<img src="${root}assets/images/skills/${esc(skill.image)}" alt="" width="48" height="48" loading="lazy" />` : `<i class="${esc(skill.icon)}" aria-hidden="true"></i>`}
                <span>${esc(skill.name)}</span>
              </div></div>`).join('')}
            </div>`;
        }).join('');
    }

    async function showProjects() {
        const projects = (await Site.load('projects')).filter(project => project.publish !== false);
        const container = document.querySelector('#projects .box-container');
        container.innerHTML = projects.filter(project => project.featured).map(Site.projectCard).join('');
        Site.openCardsOnTouch(container.querySelectorAll('.box'));

        const row = (icon, label, text) => text ? `<dt><i class="fas ${icon}"></i> ${label}</dt><dd>${esc(text)}</dd>` : '';
        document.querySelector('#research .box-container').innerHTML = projects.filter(project => project.research).map(project => `
        <article class="box">
          <span class="status">${esc(project.status)}</span>
          <h3>${esc(project.title)}</h3>
          <dl>
            ${row('fa-question-circle', 'Problem', project.research.problem)}
            ${row('fa-cogs', 'Method', project.research.method)}
            ${row('fa-lightbulb', 'Contribution', project.research.contribution)}
            ${row('fa-database', 'Data', project.research.data)}
          </dl>
          <a class="more" href="${root}projects/detail.html?id=${encodeURIComponent(project.id)}" aria-label="Read more: ${esc(project.title)}">Read more <i class="fas fa-arrow-right"></i></a>
        </article>`).join('');
    }

    async function showExperience() {
        const items = await Site.load('experience');
        document.querySelector('#experience .timeline').innerHTML = Site.timeline(items.filter(item => item.home), false);
    }

    async function showAchievements() {
        const items = await Site.load('achievements');
        document.querySelector('#awards .box-container').innerHTML = items.filter(item => item.publish !== false).map(item => `
        <article class="box">
          <i class="${esc(item.icon)}" aria-hidden="true"></i>
          <h3>${esc(item.title)}</h3>
          <p class="org">${esc(item.organization)}</p>
          <p>${esc(item.description)}</p>
          <p class="meta">${[item.date, item.scope].filter(Boolean).map(esc).join(' | ')}</p>
          ${item.project ? `<a class="more" href="${root}projects/detail.html?id=${encodeURIComponent(item.project)}" aria-label="View project for ${esc(item.title)}">View project <i class="fas fa-arrow-right"></i></a>` : ''}
          ${item.evidence ? `<a class="more" href="${esc(item.evidence)}"${Site.external(item.evidence)}>View certificate <i class="fas fa-arrow-right"></i></a>` : ''}
        </article>`).join('');
    }

    const jobs = [[showProfile], [showSkills, '#skillsContainer'], [showProjects, '#projects .box-container'],
        [showExperience, '#experience .timeline'], [showAchievements, '#awards .box-container']];
    await Promise.all(jobs.map(([job, selector]) => job().catch(error =>
        Site.showLoadError(selector && document.querySelector(selector), error))));

    /* A link such as index.html#research must land correctly after the content above it has been added.
       Fonts and images can still change the page height, so the position is corrected for a few seconds,
       or until the visitor does something. */
    const target = location.hash.length > 1 && $id(decodeURIComponent(location.hash.slice(1)));
    if (target) {
        const align = () => target.scrollIntoView({ behavior: 'instant' });
        const observer = new ResizeObserver(align);
        const inputs = ['wheel', 'touchstart', 'pointerdown', 'keydown'];
        const stop = () => { observer.disconnect(); inputs.forEach(type => removeEventListener(type, stop, true)); };
        align();
        observer.observe(document.body);
        inputs.forEach(type => addEventListener(type, stop, { capture: true, passive: true }));
        setTimeout(stop, 5000);
    }
    Site.onScroll();
    Site.tilt('.tilt');

    /* ===== SCROLL REVEAL ANIMATION ===== */
    Site.reveal('.home .content .intro', { delay: 200 });
    Site.reveal('.home .content .actions .btn', { delay: 200, interval: 100 });
    Site.reveal('.home .image', { delay: 400 });
    Site.reveal('.home .social-icons li', { interval: 200 });

    Site.reveal('.about .content h3', { delay: 200 });
    Site.reveal('.about .content .tag', { delay: 200 });
    Site.reveal('.about .content p', { delay: 200 });
    Site.reveal('.about .content .resumebtn', { delay: 200 });

    Site.reveal('.skills .container', { interval: 200 });
    Site.reveal('.skills .container .bar', { delay: 200 });
    Site.reveal('.education .box', { interval: 200 });
    Site.reveal('.work .box', { interval: 200 });
    Site.reveal('.research .box', { interval: 200 });
    Site.reveal('.experience .timeline', { delay: 200 });
    Site.reveal('.experience .timeline .container', { interval: 300 });
    Site.reveal('.awards .box', { interval: 200 });
    Site.reveal('.contact .container', { delay: 200 });
    Site.reveal('.contact .container .form-group', { delay: 200 });
})();
