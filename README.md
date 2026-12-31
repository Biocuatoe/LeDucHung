# Le Duc Hung: Portfolio

Personal portfolio of Le Duc Hung (Lê Đức Hùng), covering applied AI, research and development, embedded systems and technology products.

Live site: https://biocuatoe.github.io/LeDucHung-portfolio/

Static HTML, CSS and JavaScript with no build step. Content is stored in JSON files under `data/`.

## Run locally

```
python -m http.server 8000     # on Windows: py -m http.server 8000
```

Open http://localhost:8000. Opening `index.html` directly does not work, because browsers block JSON loading from `file://`.

## Documentation

- [Updating content](docs/MAINTENANCE.md)
- [Baseline audit and changes](docs/AUDIT.md)
- [Test report](docs/TEST_REPORT.md)
- [Deployment checklist](docs/DEPLOYMENT.md)

## Credits

Based on [Portfolio-Website](https://github.com/jigar-sable/Portfolio-Website) by Jigar Sable. The template repository has no license file, so the credit is kept here.

| Library | License |
|---|---|
| jQuery 3.6.0, Typed.js 2.0.5, VanillaTilt 1.7.0, particles.js | MIT |
| ScrollReveal 4.0.9, Isotope 3.0.6 | GPL-3.0 for open source use; commercial license otherwise |
| Font Awesome Free 5.15.3 | Icons CC BY 4.0, fonts SIL OFL 1.1, code MIT |
| Poppins, Nunito | SIL OFL 1.1 |
| Devicon 2.16.0 (technology icons) | MIT; logos belong to their owners |
