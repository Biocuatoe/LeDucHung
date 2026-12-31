// Content check, no dependencies. Run from the repository root: node tools/check.mjs
import fs from 'node:fs';
import path from 'node:path';

const problems = [];
const read = name => JSON.parse(fs.readFileSync(`data/${name}.json`, 'utf8'));
const need = (item, keys, where) => keys.forEach(key => { if (item[key] === undefined || item[key].length === 0) problems.push(`${where}: "${key}" is missing`); });
const file = (name, where) => { if (!fs.existsSync(name)) problems.push(`${where}: file not found: ${name}`); };
const STATUS = ['Prototype', 'Completed Project', 'Simulation Study', 'Ongoing Research', 'Concept Development', 'Public Demo'];
const FILTERS = ['research', 'ai', 'embedded', 'mobility', 'product', 'software'];

const profile = read('profile'), projects = read('projects'), skills = read('skills'), experience = read('experience'), achievements = read('achievements');
need(profile, ['name', 'email', 'typing', 'social', 'footer'], 'profile');
if (profile.cv.url && !/^https?:/.test(profile.cv.url)) file(profile.cv.url, 'profile.cv');

const ids = new Set();
for (const p of projects) {
    const where = `project ${p.id}`;
    need(p, ['id', 'name', 'title', 'domain', 'filters', 'status', 'icon', 'summary', 'overview', 'sections', 'technologies', 'links'].filter(key => key !== 'links'), where);
    if (ids.has(p.id)) problems.push(`${where}: duplicate id`);
    ids.add(p.id);
    if (!STATUS.includes(p.status)) problems.push(`${where}: unknown status "${p.status}"`);
    p.filters.filter(f => !FILTERS.includes(f)).forEach(f => problems.push(`${where}: unknown filter "${f}"`));
    if (p.summary.length > 115) problems.push(`${where}: summary is ${p.summary.length} characters, the card fits about 115`);
    if (p.image) { file(`assets/images/projects/${p.image}`, where); need(p, ['imageAlt'], where); }
    (p.links || []).forEach(l => { if (!/^https:\/\//.test(l.url)) problems.push(`${where}: link "${l.label}" needs a full https address`); });
}
skills.forEach(g => g.skills.forEach(s => { if (s.image) file(`assets/images/skills/${s.image}`, `skill ${s.name}`); else need(s, ['icon'], `skill ${s.name}`); }));
experience.forEach(e => need(e, ['organization', 'role', 'summary'], `experience ${e.organization}`));
achievements.forEach(a => { need(a, ['title', 'organization', 'icon'], `achievement ${a.title}`); if (a.project && !ids.has(a.project)) problems.push(`achievement ${a.title}: unknown project "${a.project}"`); });

// leftovers of the template author and unfinished text in anything that is published
const walk = dir => fs.readdirSync(dir, { withFileTypes: true }).flatMap(e => e.isDirectory() ? walk(path.join(dir, e.name)) : path.join(dir, e.name));
const published = ['index.html', '404.html', ...['projects', 'experience', 'data', 'assets/js', 'assets/css'].flatMap(walk)];
for (const f of published) {
    const text = fs.readFileSync(f, 'utf8');
    for (const word of ['jigar', 'TODO', 'lorem ipsum', 'tawk.to', 'emailjs', 'XXX']) if (text.toLowerCase().includes(word.toLowerCase())) problems.push(`${f}: contains "${word}"`);
}
console.log(problems.length ? problems.map(p => `- ${p}`).join('\n') : `OK: ${projects.length} projects, ${experience.length} experience entries, ${achievements.length} achievements`);
process.exit(problems.length ? 1 : 0);
