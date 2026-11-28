import { readFileSync, writeFileSync } from 'node:fs';

// Keep the current production features intact while changing only public branding.
const appPath = 'src/App.tsx';
let app = readFileSync(appPath, 'utf8');
const oldLogo = `<span className="brand-mark">\n            <Brain size={22} />\n          </span>`;
const newLogo = '<img style={{ width: 48, height: 48, objectFit: "cover", borderRadius: 12 }} src={`${import.meta.env.BASE_URL}eduhub-logo.svg`} alt="Eduhub SA logo" />';
if (!app.includes(oldLogo)) throw new Error('Expected original logo markup not found; branding needs review.');
app = app.replaceAll('EduPulse', 'Eduhub').replaceAll('EDU PULSE', 'EDUHUB').replaceAll('Mahlangu and Masonto Tech Foundation', 'M&M Tech Innovation').replace(oldLogo, newLogo);
writeFileSync(appPath, app);
const htmlPath = 'index.html';
const html = readFileSync(htmlPath, 'utf8');
if (!html.includes('EduPulse SA')) throw new Error('Expected original title not found; branding needs review.');
writeFileSync(htmlPath, html.replaceAll('EduPulse', 'Eduhub'));
