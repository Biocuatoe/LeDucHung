# Deployment checklist

The site is published from `main`, so merging to `main` puts it online.

Before merging:

- [ ] Content approved by the site owner
- [ ] CV added, or left out on purpose
- [ ] `node tools/check.mjs` reports OK
- [ ] No files from `owner-review/` staged (`git status`)
- [ ] Images cleared for publication, including people shown in photos
- [ ] LinkedIn, GitHub and demo links opened by hand

Publish:

```
git switch main
git merge --no-ff portfolio-content-rebuild
git push origin main
```

After publishing:

- [ ] Home, projects, one project detail, experience and a wrong address open correctly
- [ ] Contact form opens the email app on a phone and a computer
- [ ] Link preview checked in LinkedIn Post Inspector
- [ ] In the GitHub repository settings, replace the website address and description, which still come from the template

If the repository is renamed, the site address changes and the old address stops working. Update the addresses in `index.html`, `projects/index.html`, `experience/index.html`, `README.md` and the name list in `404.html`.

Rollback: `git revert -m 1 <merge commit>` and push. The previous version is commit `db99301`.
