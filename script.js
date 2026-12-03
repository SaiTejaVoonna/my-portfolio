const projects = [{"id": "stash", "name": "Stash", "kind": "Productivity", "icon": "folder", "color": "stash", "tagline": "A home for the things you want to keep.", "summary": "Capture notes, photos, files, and scans. Keep them together in collections and find them when you need them.", "live": "https://stash.stvoonna.workers.dev/", "repo": "Stash", "category": "tools", "status": "In active development", "stack": ["JavaScript", "IndexedDB", "Service worker", "Cloudflare Workers"], "image": null, "features": ["Notes, an inbox, and collections", "Document scanning and on-device text recognition", "Optional Google Drive sync and encrypted Vault"], "problem": "Useful information ends up scattered across notes, screenshots, files, and messages. Stash brings those everyday captures into one browser app.", "role": "Product concept, feature priorities, interface direction, hands-on testing, and iteration with AI coding tools.", "approach": "A framework-free JavaScript app stores data on the device. IndexedDB handles local storage and a service worker supports offline use. Optional sync connects to the user’s Google Drive.", "decisions": "Local-first storage keeps the core app usable without an account. Cloudflare Workers serves the static build; it does not provide a database for personal notes.", "limits": "A personal project in active development. Backup remains important because browsers can clear local storage; broader sync options and native apps remain future work.", "docs": "https://github.com/SaiTejaVoonna/Stash/blob/main/README.md"}, {"id": "scanner", "name": "PDF Scanner", "kind": "Document tools", "icon": "scan", "color": "scanner", "tagline": "From paper to PDF, on your device.", "summary": "Scan pages, correct the edges, and create a PDF. Compress, combine, split, and resize without uploading your documents.", "live": "https://saitejavoonna.github.io/pdf-scanner/", "repo": "pdf-scanner", "category": "tools", "status": "Web beta", "stack": ["TypeScript", "Vite", "pdf-lib", "GitHub Pages"], "image": "https://raw.githubusercontent.com/SaiTejaVoonna/pdf-scanner/claude/amazing-babbage-qr2tmb/docs/screenshots/ui-desktop-home.png", "features": ["Camera scanning with editable page corners", "PDF compression, combining, and splitting", "Offline use after the first load"], "problem": "Scanning a document and performing a few simple PDF tasks should not require a subscription or an upload to a server.", "role": "Concept and product direction, testing with real photos, selecting features, and feedback on usability. Claude Code contributed implementation, tests, and documentation.", "approach": "TypeScript and Vite power the web application, with pdf-lib for PDF operations. Page detection combines computer vision with a small browser-run corner model.", "decisions": "Document processing runs on the device. The web app is hosted on GitHub Pages and supports offline use. A separate Android implementation is in the repository.", "limits": "An early web beta. Automatic cropping can need manual adjustment. Searchable OCR, sync, and password-protected PDFs remain future work.", "docs": "https://github.com/SaiTejaVoonna/pdf-scanner/blob/claude/amazing-babbage-qr2tmb/README.md"}, {"id": "games", "name": "Classic Games", "kind": "Browser games", "icon": "game", "color": "games", "tagline": "Familiar games. A fresh place to play.", "summary": "Take the scenic route in Cruise or chase your high score in Snake. A small collection built for the browser.", "live": "https://saitejavoonna.github.io/classic-games/", "repo": "classic-games", "category": "play", "status": "Playable prototype", "stack": ["JavaScript", "HTML & CSS", "Web Audio", "GitHub Pages"], "image": "https://raw.githubusercontent.com/SaiTejaVoonna/classic-games/main/docs/screenshots/playable-colour-1366x768.png", "features": ["Snake and the pseudo-3D driving game Cruise", "A shared launcher with local progress and scores", "Synthesized sound, effects, and engine audio in Cruise"], "problem": "Revisit familiar game ideas with a calm interface and a straightforward way to start playing.", "role": "Game and experience direction, feature decisions, feedback, and iteration through AI-assisted development.", "approach": "A dependency-free HTML, CSS, and JavaScript project with no backend. The launcher connects Snake and Cruise; game progress and scores stay on the device.", "decisions": "Cruise synthesizes its soundtrack, engine, and effects rather than depending on audio files. Browser-native implementation keeps the project easy to open and inspect.", "limits": "A prototype with its own mechanics. It does not claim exact historical accuracy. The repository notes that audio and real-phone testing need further validation.", "docs": "https://github.com/SaiTejaVoonna/classic-games/blob/main/README.md"}, {"id": "mascots", "name": "Mascot for Agents", "kind": "Creative tools", "icon": "bubble", "color": "mascots", "tagline": "A little more personality, in pixels.", "summary": "Explore paired GPT and Claude reactions, download stickers and animations, or give the characters a stage in Little Theatre.", "live": "https://saitejavoonna.github.io/mascot-for-agents/", "repo": "mascot-for-agents", "category": "play", "status": "Gallery + theatre beta", "stack": ["JavaScript", "Python", "Pillow", "GitHub Pages"], "image": "https://saitejavoonna.github.io/mascot-for-agents/assets/collection/claude-v5/contact-sheet.jpg", "features": ["116 paired character reactions", "Transparent PNG, GIF, and WebP exports", "Little Theatre beta for dialogue, voices, and captions"], "problem": "Make expressive character reactions easier to browse, preview, and reuse, with consistent moods across two community mascots.", "role": "Creative direction, expression and interaction decisions, visual review, and iterative feedback with AI-assisted development.", "approach": "A static browser gallery uses HTML, CSS, and JavaScript. Python and Pillow generate the character assets and animations. GitHub Pages hosts the gallery and theatre prototype.", "decisions": "The collection includes editable source and multiple export formats. Reduced-motion support and static previews make motion optional.", "limits": "Independent community artwork, not an official OpenAI or Anthropic product. Little Theatre is a 2D beta; prepared voices, 3D stages, and precise lip sync remain future work.", "docs": "https://github.com/SaiTejaVoonna/mascot-for-agents/blob/main/README.md"}];
const icon = name => `<svg class="icon" aria-hidden="true"><use href="#${name}"/></svg>`;
const escapeHTML = value => String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const external = (url, label, className = '') => `<a href="${url}" class="${className}" target="_blank" rel="noopener noreferrer">${label}<span class="sr-only"> (opens in a new tab)</span></a>`;
const dialog = document.getElementById('project-dialog');
let opener;
function openProject(id, trigger) {
 const p = projects.find(project => project.id === id);
 if (!p) return;
 opener = trigger;
 const content = document.getElementById('dialog-content');
 const section = (title, text) => `<details><summary>${title}</summary><p>${escapeHTML(text)}</p></details>`;
 content.innerHTML = `<div class="dialog-heading ${p.color}"><div class="dialog-heading-top"><span class="app-icon">${icon(p.icon)}</span><div><h2 id="dialog-title">${escapeHTML(p.name)}</h2><span class="project-kind">${escapeHTML(p.status)}</span></div></div><p>${escapeHTML(p.tagline)}</p><div class="dialog-actions">${external(p.live, icon('globe')+'Open app', 'primary-button')}${external('https://github.com/SaiTejaVoonna/'+p.repo, icon('github')+'Source code','quiet-link')}</div><div class="dialog-stack" aria-label="Technology stack">${p.stack.map(s=>`<span>${escapeHTML(s)}</span>`).join('')}</div></div><div class="dialog-sections"><details open><summary>What it does</summary><ul>${p.features.map(f=>`<li>${escapeHTML(f)}</li>`).join('')}</ul></details>${section('Why I built it',p.problem)}${section('My contribution & AI collaboration',p.role)}${section('Stack & how it works',p.approach)}${section('Key decisions',p.decisions)}${section('Current status & limitations',p.limits)}<p class="dialog-footnote">Details are based on the project repository. ${external(p.docs,'Read the documentation')}.</p></div>`;
 dialog.showModal();
 dialog.scrollTop = 0;
 document.body.classList.add('dialog-open');
 document.getElementById('close-dialog').focus();
}
document.querySelectorAll('[data-project]').forEach(button=>button.addEventListener('click',()=>openProject(button.dataset.project,button)));
document.getElementById('close-dialog').addEventListener('click',()=>dialog.close());
dialog.addEventListener('click',event=>{if(event.target===dialog){const r=dialog.getBoundingClientRect();if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom)dialog.close();}});
dialog.addEventListener('close',()=>{document.body.classList.remove('dialog-open');opener?.focus({preventScroll:true});});
const filters = document.querySelectorAll('[data-filter]');
filters.forEach(button=>button.addEventListener('click',()=>{
 filters.forEach(other=>other.setAttribute('aria-pressed',String(other===button)));
 let count=0;
 document.querySelectorAll('.project-card').forEach(card=>{card.hidden=button.dataset.filter!=='all'&&card.dataset.category!==button.dataset.filter;if(!card.hidden)count++;});
 document.getElementById('filter-status').textContent=`Showing ${count} projects.`;
}));
const themeButton=document.getElementById('theme-toggle');
function setTheme(theme){document.documentElement.dataset.theme=theme;themeButton.setAttribute('aria-label',`Switch to ${theme==='dark'?'light':'dark'} theme`);document.querySelector('meta[name="theme-color"]').content=theme==='dark'?'#0e1c28':'#f5f8fa';}
let initialTheme=matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';
try{initialTheme=localStorage.getItem('teja-theme')||initialTheme;}catch{}
setTheme(initialTheme);
themeButton.addEventListener('click',()=>{const theme=document.documentElement.dataset.theme==='dark'?'light':'dark';setTheme(theme);try{localStorage.setItem('teja-theme',theme);}catch{}});
document.getElementById('year').textContent=new Date().getFullYear();
if('IntersectionObserver' in window){
 const sections=[...document.querySelectorAll('main>section')];
 const navObserver=new IntersectionObserver(entries=>{entries.forEach(entry=>{if(entry.isIntersecting){document.querySelectorAll('.mobile-nav a').forEach(a=>{if(a.getAttribute('href')==='#'+entry.target.id)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current');});}});},{rootMargin:'-10% 0px -55% 0px'});
 sections.forEach(section=>navObserver.observe(section));
 if(!matchMedia('(prefers-reduced-motion: reduce)').matches){const reveals=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('entered');reveals.unobserve(entry.target);}}),{threshold:.12});document.querySelectorAll('.section-top,.project-card,.about-title,.about-body,.practice-list>div,.contact-section').forEach(el=>reveals.observe(el));}
}
const demos = {
 scanner: {name:'PDF Scanner',url:'https://saitejavoonna.github.io/pdf-scanner/',poster:'https://raw.githubusercontent.com/SaiTejaVoonna/pdf-scanner/claude/amazing-babbage-qr2tmb/docs/screenshots/ui-desktop-home.png',title:'Paper to PDF. On your device.',description:'Explore the scanner and PDF tools in the actual app.'},
 snake: {name:'Snake',url:'https://saitejavoonna.github.io/classic-games/snake/',poster:'https://raw.githubusercontent.com/SaiTejaVoonna/classic-games/main/docs/screenshots/playable-colour-1366x768.png',title:'Your next high score starts here.',description:'Play the real browser game. Click inside the preview to use the controls.'},
 mascots: {name:'Mascot gallery',url:'https://saitejavoonna.github.io/mascot-for-agents/',poster:'https://saitejavoonna.github.io/mascot-for-agents/assets/collection/claude-v5/contact-sheet.jpg',title:'Find a feeling. Meet the characters.',description:'Browse expressions and try the actual gallery’s filters and previews.'}
};
let selectedDemo='scanner';
const demoStage=document.getElementById('demo-stage');
const demoStatus=document.getElementById('demo-status');
const stopPreview=document.getElementById('stop-preview');
function showDemoCover(focusLaunch=false){
 const d=demos[selectedDemo];
 document.getElementById('demo-name').textContent=d.name;
 document.getElementById('demo-external').href=d.url;
 demoStage.innerHTML=`<div class="demo-cover"><img src="${d.poster}" alt="${d.name} app preview" width="1366" height="768" loading="lazy"><div class="demo-invitation"><h3>${escapeHTML(d.title)}</h3><p>${escapeHTML(d.description)}</p><button id="load-preview" class="primary-button" type="button">Launch ${escapeHTML(d.name)}</button></div></div>`;
 stopPreview.hidden=true;
 demoStatus.textContent='The app loads when you launch the preview.';
 if(focusLaunch)document.getElementById('load-preview').focus({preventScroll:true});
}
document.querySelectorAll('[data-demo]').forEach(button=>button.addEventListener('click',()=>{
 selectedDemo=button.dataset.demo;
 document.querySelectorAll('[data-demo]').forEach(other=>other.setAttribute('aria-pressed',String(other===button)));
 showDemoCover();
}));
demoStage.addEventListener('click',event=>{
 if(!event.target.closest('#load-preview'))return;
 const d=demos[selectedDemo];
 const frame=document.createElement('iframe');
 frame.title=`${d.name} — interactive live app`;
 frame.src=d.url;
 frame.referrerPolicy='strict-origin-when-cross-origin';
 frame.setAttribute('allow','fullscreen');
 frame.addEventListener('load',()=>{if(frame.isConnected){demoStatus.textContent=`${d.name} preview opened. You can also use “Open full app” above.`;frame.focus({preventScroll:true});}},{once:true});
 demoStage.replaceChildren(frame);
 stopPreview.hidden=false;
 demoStatus.textContent=`Opening ${d.name}…`;
});
stopPreview.addEventListener('click',()=>showDemoCover(true));
