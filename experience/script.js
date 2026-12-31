/* Experience page: full timeline. */
(async function () {
    const container = document.querySelector('.experience .timeline');
    try {
        container.innerHTML = Site.timeline(await Site.load('experience'), true);
        Site.reveal('.experience .timeline', { delay: 200 });
        Site.reveal('.experience .timeline .container', { interval: 300 });
    } catch (error) { Site.showLoadError(container, error); }
})();
