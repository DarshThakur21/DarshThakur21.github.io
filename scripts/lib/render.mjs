const escapeMap = {'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'};

export function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, character => escapeMap[character]);
}

export function escapeJson(value) {
  return JSON.stringify(value).replace(/</g, '\\u003c').replace(/>/g, '\\u003e').replace(/&/g, '\\u0026');
}

export function escapeMarkdown(value = '') {
  return String(value).replace(/([\\`*_[\]<>|])/g, '\\$1').replace(/\r?\n/g, ' ');
}

function externalAttributes(url) {
  return /^https:\/\//i.test(url) ? ' target="_blank" rel="noopener noreferrer"' : '';
}

function link(linkData, className = '') {
  const classAttr = className ? ` class="${escapeHtml(className)}"` : '';
  return `<a${classAttr} href="${escapeHtml(linkData.url)}"${externalAttributes(linkData.url)}>${escapeHtml(linkData.label)}</a>`;
}

const icons = {
  menu: '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="M4 7h16M4 12h16M4 17h16"/></svg>',
  close: '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg>',
  sun: '<svg aria-hidden="true" viewBox="0 0 24 24"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.42 1.42M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.42-1.42M17.66 6.34l1.41-1.41"/></svg>',
  moon: '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="M20 15.3A8.5 8.5 0 0 1 8.7 4a8.5 8.5 0 1 0 11.3 11.3Z"/></svg>',
  arrow: '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
  external: '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="M14 5h5v5M10 14 19 5M19 13v6H5V5h6"/></svg>'
};

function symbol(content, solid = false) {
  return `<svg aria-hidden="true" viewBox="0 0 24 24"${solid ? ' class="solid"' : ''}>${content}</svg>`;
}

const actions = {
  GitHub: symbol('<path d="M12 .6a11.7 11.7 0 0 0-3.7 22.8c.58.1.8-.25.8-.56v-2.2c-3.26.7-3.95-1.38-3.95-1.38-.53-1.36-1.3-1.72-1.3-1.72-1.06-.72.08-.7.08-.7 1.17.08 1.8 1.2 1.8 1.2 1.04 1.79 2.73 1.27 3.4.98.1-.75.41-1.27.74-1.56-2.6-.3-5.33-1.3-5.33-5.78 0-1.28.46-2.32 1.21-3.14-.12-.3-.52-1.49.12-3.1 0 0 .98-.31 3.22 1.2a11.3 11.3 0 0 1 5.84 0c2.24-1.51 3.22-1.2 3.22-1.2.64 1.61.24 2.8.12 3.1.76.82 1.21 1.86 1.21 3.14 0 4.5-2.74 5.48-5.35 5.77.42.36.8 1.07.8 2.17v3.22c0 .31.21.67.81.56A11.7 11.7 0 0 0 12 .6Z"/>', true),
  LinkedIn: symbol('<path fill-rule="evenodd" d="M3.6 1.5h16.8c1.2 0 2.1.9 2.1 2.1v16.8c0 1.2-.9 2.1-2.1 2.1H3.6c-1.2 0-2.1-.9-2.1-2.1V3.6c0-1.2.9-2.1 2.1-2.1ZM5 9h3v10H5zm1.5-5a1.8 1.8 0 1 0 .01 3.6A1.8 1.8 0 0 0 6.5 4Zm3.65 5h3v1.38h.05c.42-.8 1.46-1.65 3-1.65 3.2 0 3.8 2 3.8 4.75V19h-3.12v-4.9c0-1.17-.02-2.69-1.63-2.69s-1.9 1.28-1.9 2.6V19h-3.2Z"/>', true),
  Email: symbol('<rect x="2" y="4" width="20" height="16" rx="3"/><path d="m3 6 9 7 9-7"/>'),
  download: symbol('<path d="M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5"/>'),
  down: symbol('<path d="M12 4v16m-7-7 7 7 7-7"/>'),
  diagonal: symbol('<path d="M6 18 18 6M6 6h12v12"/>'),
  pin: symbol('<path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/>'),
  plus: symbol('<path d="M5 12h14m-7-7v14"/>')
};

const pixelIcons = {
  projects: 'M2 4h8v2h2v2h10v12H2zM4 6v4h16V9H10V7H8V6z',
  experience: 'M8 2h8v4h6v14H2V6h6zm2 2v2h4V4zM4 10v2h6v2h4v-2h6v-2h-6v1h-4v-1z',
  skills: 'M8 4h8v2h2v2h2v8h-2v2h-2v2H8v-2H6v-2H4V8h2V6h2zm0 4v8h8V8zM7 1h2v4H7zm4 0h2v4h-2zm4 0h2v4h-2zM7 19h2v4H7zm4 0h2v4h-2zm4 0h2v4h-2zM1 7h4v2H1zm0 4h4v2H1zm0 4h4v2H1zM19 7h4v2h-4zm0 4h4v2h-4zm0 4h4v2h-4z',
  contact: 'M2 5h20v14H2zm2 2v2h2v2h2v2h2v2h4v-2h2v-2h2V9h2V7h-3v2h-2v2h-2v1h-2v-1H9V9H7V7z'
};

function sectionHeading(id, title) {
  const pixel = symbol(`<path fill-rule="evenodd" d="${pixelIcons[id]}"/>`, true);
  return `<h2 id="${id}-heading">${pixel}${escapeHtml(title)}</h2>`;
}

function renderHeader(config) {
  const navigation = config.navigation.map(item => `<li><a href="#${escapeHtml(item.target)}">${escapeHtml(item.label)}</a></li>`).join('');
  return `<a class="skip-link" href="#main-content">Skip to content</a>
  <header class="site-header" data-site-header>
    <div class="wrap header-inner">
      <a class="brand" href="#top" aria-label="${escapeHtml(config.person.name)} home"><img src="assets/favicons/favicon.svg" width="34" height="34" alt="">${escapeHtml(config.person.name)}</a>
      <nav class="desktop-nav" aria-label="Primary navigation"><ul>${navigation}</ul></nav>
      <div class="header-actions">
        <button class="icon-button" type="button" data-theme-toggle aria-label="Switch to dark theme" aria-pressed="false"><span data-theme-icon-light>${icons.moon}</span><span data-theme-icon-dark hidden>${icons.sun}</span></button>
        <a class="resume" href="assets/Darsh-Thakur-Resume.pdf" download>Resume ${actions.download}</a>
        <button class="icon-button menu-button" type="button" data-menu-toggle aria-label="Open navigation" aria-expanded="false" aria-controls="mobile-navigation"><span data-menu-open>${icons.menu}</span><span data-menu-close hidden>${icons.close}</span></button>
      </div>
    </div>
    <nav class="mobile-nav" id="mobile-navigation" data-mobile-nav aria-label="Mobile navigation" hidden><ul>${navigation}</ul></nav>
  </header>`;
}

function renderHero(config) {
  const {hero,person,contact} = config;
  const links = [...contact.social_links];
  if (contact.email) links.push({name:'Email', url:'mailto:' + contact.email});
  const socials = links.map(({name,url}) =>
    `<a class="icon-button" href="${escapeHtml(url)}"${externalAttributes(url)} aria-label="${escapeHtml(name)}" title="${escapeHtml(name)}">${actions[name] || icons.external}</a>`
  ).join('');
  return `<div class="canvas"><section class="wrap hero" id="top" aria-labelledby="hero-heading">
    <div class="hero-copy">
      <div class="location">${actions.pin}${escapeHtml(person.location)}<span class="clock" data-clock></span></div>
      <h1 id="hero-heading">${escapeHtml(hero.heading)}</h1>
      <p class="role">${escapeHtml(person.professional_headline)}</p>
      <p class="intro">${escapeHtml(hero.summary)}</p>
      <div class="hero-actions">
        <a class="button" href="${escapeHtml(hero.primary_cta.url)}">${escapeHtml(hero.primary_cta.label)} ${actions.down}</a>
        <div class="socials">${socials}</div>
      </div>
    </div>
    <img class="workstation" src="${escapeHtml(person.avatar)}" alt="${escapeHtml(config.site.seo.og_image_alt)}" width="808" height="620" fetchpriority="high">
  </section></div>`;
}

function renderProject(project) {
  const tags = (project.technologies || []).map(item => `<li>${escapeHtml(item)}</li>`).join('');
  const links = project.links.map(({label,url}) => `<a href="${escapeHtml(url)}"${externalAttributes(url)}>${actions.GitHub}${escapeHtml(label)}${actions.diagonal}</a>`).join('');
  const details = [...project.actions,...project.outcomes].map(item => `<p>${escapeHtml(item)}</p>`).join('');
  return `<article class="project" id="${escapeHtml(project.id)}">
    <img class="cover" src="${escapeHtml(project.media.src)}" width="678" height="288" alt="${escapeHtml(project.media.alt)}">
    <div class="project-body">
      <h3>${escapeHtml(project.name)}</h3>
      <p>${escapeHtml(project.summary)}</p>
      <ul class="tags">${tags}</ul>
      <details>
        <summary><span>How it works</span>${actions.plus}</summary>
        <div class="story"><h4>${escapeHtml(project.challenge)}</h4>${details}</div>
      </details>${links ? `<div class="repo-links">${links}</div>` : ''}
    </div>
  </article>`;
}

function renderProjects(config) {
  const projects = config.projects.items.filter(item => item.featured).map(renderProject).join('');
  return `<section id="projects" class="wrap section" aria-labelledby="projects-heading">
    <div class="section-head">
      ${sectionHeading('projects',config.projects.title)}
      <a class="github-link" href="${escapeHtml(config.hero.secondary_cta.url)}" target="_blank" rel="noopener noreferrer">View GitHub ${actions.diagonal}</a>
    </div>
    <div class="projects" id="impact">${projects}</div>
    <details class="more" id="work">
      <summary>${actions.GitHub}${escapeHtml(config.open_source.title)}${actions.plus}</summary>
      ${config.open_source.items.map(item => `<a href="${escapeHtml(item.url)}"${externalAttributes(item.url)}><strong>${escapeHtml(item.name)}</strong><span>${escapeHtml(item.summary)}</span>${actions.diagonal}</a>`).join('')}
    </details>
  </section>`;
}

function renderExperience(config) {
  const jobs = config.experience.jobs.map(job=>`<article class="job">
    <p class="dates">${escapeHtml(job.date)}</p>
    <div><h3>${escapeHtml(job.role)}</h3><p class="company">${escapeHtml(job.company)}</p>
    ${job.responsibilities.length ? `<ul>${job.responsibilities.map(item=>`<li>${escapeHtml(item)}</li>`).join('')}</ul>` : ''}</div>
  </article>`).join('');
  return `<section id="experience" class="wrap section" aria-labelledby="experience-heading">
    ${sectionHeading('experience',config.experience.title)}<div class="timeline">${jobs}</div>
  </section>`;
}

function renderProof(config) {
  const items = config.proof.items.map(item => {
    if(typeof item === 'string') return `<li>${escapeHtml(item)}</li>`;
    if(item.url) return `<li>${link({label:item.name,url:item.url})}</li>`;
    return `<li><strong>${escapeHtml(item.name)}</strong><span>${escapeHtml(item.tools.join(', '))}</span></li>`;
  }).join('');
  const [degree,school,certificate] = config.proof.education || [];
  return `<section class="wrap section" id="skills" aria-labelledby="skills-heading">
    ${sectionHeading('skills',config.proof.title)}
    <div class="proof" id="proof"><ul class="skill-list">${items}</ul>
    ${degree ? `<div class="education"><h3>Education</h3><strong>${escapeHtml(degree)}</strong><p>${escapeHtml(school)}</p>
    <h3>Certification</h3><p>${escapeHtml(certificate)}</p></div>` : ''}</div>
  </section>`;
}

function renderContact({contact}) {
  return `<section id="contact" class="canvas" aria-labelledby="contact-heading">
    <div class="wrap contact-inner"><div>${sectionHeading('contact',contact.heading)}<p>${escapeHtml(contact.summary)}</p></div>
    <div class="contact-actions"><a class="button" href="${escapeHtml(contact.primary_cta.url)}"${externalAttributes(contact.primary_cta.url)}>${actions.LinkedIn}${escapeHtml(contact.primary_cta.label)}${actions.diagonal}</a>
    ${contact.email ? `<a class="mail" href="mailto:${escapeHtml(contact.email)}">${actions.Email}${escapeHtml(contact.email)}</a>` : ''}</div></div>
  </section>`;
}

function renderFooter(config, year) {
  const social = config.contact.social_links.map(item => `<a href="${escapeHtml(item.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(item.name)}</a>`).join('');
  return `<footer class="site-footer"><div class="footer-inner"><p>© ${year} ${escapeHtml(config.footer.copyright)}. All rights reserved.</p><nav aria-label="Social links">${social}</nav>${config.footer.show_built_with ? `<p class="built-with">${escapeHtml(config.footer.built_with_text)}</p>` : ''}</div></footer>`;
}

export function renderHtml(config, {year = new Date().getUTCFullYear()} = {}) {
  const canonical = `${config.site.base_url.replace(/\/$/, '')}/`;
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: config.person.name,
    url: canonical,
    image: config.site.seo.og_image,
    jobTitle: config.person.current_role,
    worksFor: {'@type': 'Organization', name: config.person.organization},
    sameAs: config.contact.social_links.map(item => item.url),
    knowsAbout: config.person.focus_areas,
    knowsLanguage: config.person.languages,
    mainEntityOfPage: {'@type': 'WebPage', '@id': canonical},
    subjectOf: config.projects.items.filter(item => item.featured).map(item => ({'@type': 'CreativeWork', name: item.name, description: item.summary, url: item.links[0]?.url || canonical + '#' + item.id}))
  };
  return `<!DOCTYPE html>
<html lang="${escapeHtml(config.site.language)}" data-theme="light">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${escapeHtml(config.site.seo.title)}</title>
  <meta name="description" content="${escapeHtml(config.site.seo.description)}">
  <meta name="author" content="${escapeHtml(config.person.name)}">
  <meta name="keywords" content="${escapeHtml(config.site.seo.keywords.join(', '))}">
  <meta name="theme-color" content="#ffffff" data-theme-color>
  <link rel="canonical" href="${escapeHtml(canonical)}">
  <link rel="preload" as="font" type="font/woff2" href="assets/fonts/geist.woff2" crossorigin>
  <link rel="stylesheet" href="styles.css">
  <link rel="icon" href="assets/favicons/favicon.svg" type="image/svg+xml">
  <link rel="manifest" href="site.webmanifest">
  <meta property="og:type" content="profile">
  <meta property="og:title" content="${escapeHtml(config.site.seo.title)}">
  <meta property="og:description" content="${escapeHtml(config.site.seo.description)}">
  <meta property="og:url" content="${escapeHtml(canonical)}">
  <meta property="og:image" content="${escapeHtml(config.site.seo.og_image)}">
  <meta property="og:image:alt" content="${escapeHtml(config.site.seo.og_image_alt)}">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${escapeHtml(config.site.seo.title)}">
  <meta name="twitter:description" content="${escapeHtml(config.site.seo.description)}">
  <meta name="twitter:image" content="${escapeHtml(config.site.seo.og_image)}">
  <script type="application/ld+json">${escapeJson(jsonLd)}</script>
  <script>try{document.documentElement.dataset.theme=localStorage.getItem('portfolio-theme')||(matchMedia('(prefers-color-scheme:dark)').matches?'dark':'light')}catch{document.documentElement.dataset.theme='light'}</script>
  <noscript><style>button.icon-button{display:none}</style></noscript>
</head>
<body>
  ${renderHeader(config)}
  <main id="main-content" tabindex="-1">
    ${renderHero(config)}
    ${renderProjects(config)}
    ${renderExperience(config)}
    ${renderProof(config)}
    ${renderContact(config)}
  </main>
  ${renderFooter(config, year)}
  <script src="app.js" defer></script>
</body>
</html>\n`;
}

export function renderSiteReadme(config) {
  return `# ${escapeMarkdown(config.person.name)}\n\n${escapeMarkdown(config.person.professional_headline)}\n\n[Visit the portfolio](${config.site.base_url}) · [GitHub](https://github.com/${config.person.github_username})\n\n## Selected projects\n\n${config.projects.items.filter(item => item.featured).map(item => `- **${escapeMarkdown(item.name)}** — ${escapeMarkdown(item.summary)}`).join('\n')}\n\n## Contact\n\n${escapeMarkdown(config.contact.summary)}\n\n${config.contact.social_links.map(item => `- [${escapeMarkdown(item.name)}](${item.url})`).join('\n')}\n`;
}

export function renderProfileReadme(config) {
  const {person, contact, site, projects} = config;
  const base = site.base_url.replace(/\/$/, '');
  const assets = base + '/assets';
  const stats = `https://raw.githubusercontent.com/${person.github_username}/${person.github_username}/main/stats`;
  const buttons = [
    ['Portfolio', base + '/'],
    ['LinkedIn', contact.social_links.find(link => link.name === 'LinkedIn')?.url],
    ['Email', contact.email && `mailto:${contact.email}`],
    ['Resume', `${assets}/Darsh-Thakur-Resume.pdf`]
  ].filter(([,url]) => url).map(([label,url]) =>
    `  <a href="${escapeHtml(url)}"><img alt="${label}" height="30" src="${assets}/profile/${label.toLowerCase()}.svg"></a>`
  ).join('\n');

  const rows = projects.items.filter(project => project.featured).map(project => {
    const anchor = `${base}/#${project.id}`;
    const image = new URL(project.media.src, base).href;
    const sources = project.links.map(({label,url}) =>
      `<a href="${escapeHtml(url)}">${escapeHtml(label)}</a>`
    ).join(' · ');
    const tools = (project.technologies || []).map(item => `<code>${escapeHtml(item)}</code>`).join(' ');
    return `  <tr>
    <td width="27%"><a href="${anchor}"><img src="${escapeHtml(image)}" alt="${escapeHtml(project.media.alt)}" width="240"></a></td>
    <td>
      <strong><a href="${anchor}">${escapeHtml(project.name)}</a></strong>${sources ? ` &nbsp;·&nbsp; ${sources}` : ''}<br>
      ${escapeHtml(project.summary)}<br>
      ${tools}
    </td>
  </tr>`;
  }).join('\n');

  return `<h1 align="center">Hi, I’m ${escapeHtml(person.name)}&nbsp;👋</h1>
<p align="center"><strong>${escapeHtml(person.current_role)} at ${escapeHtml(person.organization)}</strong> &nbsp;·&nbsp; ${escapeHtml(person.location)}</p>

<img align="right" width="28%" src="${assets}/workstation.png" alt="A pixel cat sleeping on my computer">

I build **Java services**, **React Native apps**, and **AI agents in Python**. I like working on problems that show up when a connection drops, a request arrives twice, or a service fails.

- At work, I migrated seven modules from Java 8 to Java 17.
- I built a Spring AI assistant that cut employee history lookups from minutes to seconds.
- At home, I use old Android phones to host files and run local AI models.

<br clear="right">

<p align="center">
${buttons}
</p>

## GitHub activity

<p align="center">
  <a href="https://github.com/${person.github_username}?tab=overview"><img src="${stats}/activity.svg" alt="Monthly GitHub contributions over the last 12 months" width="385"></a>
  <a href="https://github.com/${person.github_username}?tab=repositories"><img src="${stats}/languages.svg" alt="Primary languages across my public repositories" width="385"></a>
</p>

## Selected projects

<table>
${rows}
</table>

[Explore the portfolio](${base}/#projects) &nbsp;·&nbsp; [Browse all repositories](https://github.com/${person.github_username}?tab=repositories)
`;
}
