/* Project details page: projects/detail.html?id=<project id> */
(async function () {
    const { esc } = Site;
    const container = document.getElementById('project');
    const id = new URLSearchParams(location.search).get('id');
    try {
        const project = (await Site.load('projects')).find(item => item.id === id && item.publish !== false);
        if (!project) {
            container.innerHTML = '<h1 class="heading">Project <span>not found</span></h1><p class="lead">This project does not exist or has been moved. All projects are listed on the projects page.</p>';
            return;
        }
        document.title = `${project.name} | Le Duc Hung`;
        document.querySelector('meta[name="description"]').content = project.summary;
        const fact = (label, value) => value ? `<div><dt>${label}</dt><dd>${esc(value)}</dd></div>` : '';
        const r = project.research;
        container.innerHTML = `
        <h1 class="heading">${esc(project.title)}</h1>
        <p class="domain">${esc(project.domain)}</p>
        <div class="layout">
          <aside>
            <figure>${Site.projectCover(project, true)}${project.imageCaption ? `<figcaption>${esc(project.imageCaption)}</figcaption>` : ''}</figure>
            <dl class="facts">${fact('Status', project.status)}${fact('Role', project.role)}${fact('Team', project.team)}${fact('Period', project.period)}</dl>
            ${(project.links || []).length ? `<div class="btns">${project.links.map(link => `<a class="btn" href="${esc(link.url)}"${Site.external(link.url)}>${esc(link.label)} <i class="fas ${link.type === 'code' ? 'fa-code' : 'fa-eye'}"></i></a>`).join('')}</div>` : ''}
          </aside>
          <div class="body">
            <h2>Overview</h2><p>${esc(project.overview)}</p>
            ${r ? `<h2>Research design</h2><dl class="design"><dt>Problem</dt><dd>${esc(r.problem)}</dd><dt>Method</dt><dd>${esc(r.method)}</dd><dt>Contribution</dt><dd>${esc(r.contribution)}</dd><dt>Data</dt><dd>${esc(r.data)}</dd></dl>` : ''}
            ${project.sections.map(section => `<h2>${esc(section.heading)}</h2><ul>${section.items.map(item => `<li>${esc(item)}</li>`).join('')}</ul>`).join('')}
            ${project.outcome ? `<h2>Outcome</h2><p>${esc(project.outcome)}</p>` : ''}
            <h2>Technologies</h2><ul class="tech">${project.technologies.map(t => `<li>${esc(t)}</li>`).join('')}</ul>
            ${project.note ? `<p class="note"><i class="fas fa-info-circle"></i> ${esc(project.note)}</p>` : ''}
          </div>
        </div>`;
        Site.reveal('.detail aside', { delay: 100 });
        Site.reveal('.detail .body', { delay: 200, distance: '40px' });
    } catch (error) { Site.showLoadError(container, error); }
})();
