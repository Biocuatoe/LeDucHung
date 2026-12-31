/* Projects page: filterable card grid. */
(async function () {
    const container = document.querySelector('.work .box-container');
    const filters = document.getElementById('filters');
    const labels = [['*', 'All'], ['research', 'Research'], ['ai', 'Artificial Intelligence'], ['embedded', 'Embedded & IoT'],
        ['mobility', 'Intelligent Mobility'], ['product', 'Product Development'], ['software', 'Software Engineering']];
    try {
        const projects = (await Site.load('projects')).filter(project => project.publish !== false);
        filters.innerHTML = labels
            .filter(([key]) => key === '*' || projects.some(project => project.filters.includes(key)))
            .map(([key, label], i) => `<button type="button" class="btn${i ? '' : ' is-checked'}" aria-pressed="${!i}" data-filter="${key === '*' ? '*' : '.f-' + key}">${label}</button>`).join('');
        container.innerHTML = projects.map(project => `<div class="grid-item ${project.filters.map(key => `f-${key}`).join(' ')}">${Site.projectCard(project)}</div>`).join('');
        Site.openCardsOnTouch(container.querySelectorAll('.box'));

        const $grid = $(container).isotope({ itemSelector: '.grid-item', layoutMode: 'fitRows', transitionDuration: Site.reducedMotion ? 0 : '0.4s' });
        filters.addEventListener('click', event => {
            const button = event.target.closest('button');
            if (!button) return;
            filters.querySelectorAll('button').forEach(b => { b.classList.toggle('is-checked', b === button); b.setAttribute('aria-pressed', String(b === button)); });
            $grid.isotope({ filter: button.dataset.filter });
        });
    } catch (error) { Site.showLoadError(container, error); }
})();
