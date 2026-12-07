// Content: edit these lists to change the site. Everything here comes from the CV.
const AS = 'Professional work · AlphaSense';

const projects = [
  {
    id: 'mcp-gateway', featured: true, title: 'MCP Gateway for Engineering Agents', cat: 'AI & Agents', kind: 'nodes', where: AS,
    desc: 'One secured endpoint for AI coding assistants, chat and Slack agents to reach the engineering toolchain.',
    tech: ['TypeScript', 'Node.js', 'MCP', 'Kubernetes'],
    overview: 'AI assistants and agents need access to test results, pipelines, dashboards and tickets, but each tool connected separately means scattered credentials and no shared guardrails.',
    approach: 'I architected and contributed hands-on to an MCP gateway in TypeScript and Node.js: a single endpoint for AI coding assistants, chat and Slack agents to reach test management, CI, observability, issue-tracking and incident tools. Deployed on Kubernetes, secured with SSO, rate limiting, prompt-injection sanitisation and log redaction.',
    steps: ['AI assistants & agents', 'Gateway: SSO, rate limits, sanitisation, redaction', 'Test, CI, observability & issue tools'],
    results: ['Used across <b>25+ engineering teams</b>', 'Security reviewed for data leakage, prompt injection and access control']
  },
  {
    id: 'agent-runtime', featured: false, title: 'Agent Runtime & Eval Harness', cat: 'AI & Agents', kind: 'nodes', where: AS,
    desc: 'Rules-first, LLM-fallback agent runtime with an eval harness that scores routing, tool use and answers.',
    tech: ['Agents', 'Evals', 'DAG workflows', 'Skills'],
    overview: 'Agents in production need predictable routing, safe tool use and a way to prove a change made them better, not worse.',
    approach: 'Delivered an agent runtime with rules-first, LLM-fallback intent routing, planning, DAG-based workflows, subagents and a skills registry. Built an eval harness that replays canonical prompts and scores the agent on routing, tool use and answer quality.',
    steps: ['Intent routing (rules first, LLM fallback)', 'Plan', 'DAG workflow · subagents · skills', 'Eval replay & scoring'],
    results: ['Agent skills for root-cause analysis, failure classification, test generation and release sign-off', 'Slack and chat assistants let engineers and non-technical colleagues self-serve release, defect and testing status']
  },
  {
    id: 'self-healing', featured: false, title: 'Self-Healing E2E Tests', cat: 'Quality Engineering', kind: 'code', where: AS,
    desc: 'A job that reproduces failing, flaky or quarantined Playwright tests, repairs them and opens merge requests.',
    tech: ['Playwright', 'AI agents', 'CI/CD'],
    overview: 'Broken and quarantined end-to-end tests pile up, and fixing them competes with feature work.',
    approach: 'Delivered a self-healing job that reproduces failing, flaky or quarantined Playwright tests, repairs them, opens merge requests and returns the fixed tests to the suite. A dashboard tracks the median time from repair MR to merge.',
    steps: ['Detect failing / flaky test', 'Reproduce', 'Repair', 'Open MR', 'Back in the suite'],
    results: ['Repair merge requests typically merged in <b>about an hour</b>']
  },
  {
    id: 'release-readiness', featured: true, title: 'Release Readiness & Quality Gates', cat: 'Quality Engineering', kind: 'check', where: AS,
    desc: 'CI/CD quality gates and release criteria that cut release validation from two weeks to about three hours.',
    tech: ['CI/CD', 'Risk-based testing', 'Playwright'],
    overview: 'Release validation was manual-first and took two weeks, and flaky tests eroded trust in the results.',
    approach: 'Defined the automation strategy and architecture standards, moving from manual-first to automation- and risk-based testing. Designed CI/CD quality gates and release-readiness criteria (coverage, E2E validation, synthetic checks, reliability thresholds), adopted with DevEx, SRE, Security and Cloud. Led framework migrations from Selenium to Selenoid and later to Playwright.',
    steps: ['Risk-based test strategy', 'Quality gates in CI/CD', 'Release-readiness criteria', 'Adopted across product teams'],
    results: ['Release validation from <b>2 weeks to ~3 hours</b>', 'Flaky-test rate from <b>20% to 2%</b> through stability standards and quarantine workflows']
  },
  {
    id: 'automation-scale', featured: false, title: 'Test Automation at Scale', cat: 'Quality Engineering', kind: 'code', where: AS,
    desc: 'Automation architecture across frontend, backend, mobile, API and services, from zero to 95% coverage.',
    tech: ['Selenium', 'Appium', 'Pact', 'AWS'],
    overview: 'An early-stage startup with no automation and a growing product across web, mobile and API.',
    approach: 'Built web, mobile and API automation frameworks from zero and an in-house Selenium Grid on AWS EC2. Scaled the architecture to cover frontend, backend, mobile, API, integration and service-level testing, including contract testing with Pact and Android/iOS with Appium.',
    steps: ['Frameworks from zero', 'Selenium Grid on AWS', 'API & contract tests', 'Mobile (Appium)', 'Full CI/CD pipeline'],
    results: ['Coverage from <b>0% to 95%</b>', '<b>7,000+</b> manual scenarios moved into automated validation']
  },
  {
    id: 'sdet-transformation', featured: false, title: 'From Manual QA to SDET', cat: 'Leadership', kind: 'nodes', where: AS,
    desc: 'Growing a 70+ person quality organisation across Finland and India into an engineering discipline.',
    tech: ['Hiring', 'Coaching', 'Team leads'],
    overview: 'A large manual-first QA organisation needed engineering skills to keep up with an automation-first strategy.',
    approach: 'Led 70+ quality engineers across Finland and India through a layer of team leads. Owned hiring, performance reviews, promotions and development of technical leaders.',
    steps: ['Hire', 'Develop team leads', 'Coach into SDET roles', 'Engineering-owned quality'],
    results: ['Hired <b>30+</b> engineers', '<b>60</b> engineers moved from manual QA into SDET roles']
  },
  {
    id: 'ai-adoption', featured: false, title: 'AI-Assisted Development Adoption', cat: 'Leadership', kind: 'chart', where: AS,
    desc: 'Measured adoption of Claude Code and Cursor, with team baselines from industry benchmarks.',
    tech: ['Claude Code', 'Cursor', 'Agent skills'],
    overview: 'AI coding tools only pay off when engineers use them well, and adoption has to be measured, not assumed.',
    approach: 'Drove adoption of Claude Code and Cursor and coached engineers on effective use. Tracked adoption, PR cycle time and AI cost per engineer and per PR on a developer-experience platform, comparing against industry benchmarks (75th and 90th percentiles) to set baselines before team targets. Contributed to and drove adoption of a shared library of agent skills.',
    steps: ['Coach', 'Measure', 'Baseline vs benchmarks', 'Team targets'],
    results: ['<b>140+</b> versioned agent skills shared across teams for Claude Code and Cursor']
  },
  {
    id: 'eng-intelligence', featured: false, title: 'Engineering Intelligence Dashboard', cat: 'Platform & DevEx', kind: 'chart', where: AS,
    desc: 'Daily visibility into defects, incidents, coverage, stability and failure trends by team and service.',
    tech: ['DORA metrics', 'Grafana', 'APIs'],
    overview: 'Quality signals lived in separate tools, so release risk was hard to see for engineers and non-technical stakeholders.',
    approach: 'Built and maintained a dashboard that brings together production defects, incidents, coverage, stability and failure trends by team, feature and service, using DORA metrics, incident data and release health to drive priorities and root-cause analysis.',
    steps: ['Collect signals', 'Normalise', 'Analyse', 'Visualise'],
    results: ['Used to set priorities and drive root-cause analysis on regressions across <b>25+ teams</b>']
  },
  {
    id: 'finland-energy-mcp', featured: true, title: 'finland-energy-mcp', cat: 'Open Source', kind: 'code', where: 'Personal project · open source',
    desc: 'An MCP server that answers Finnish household electricity questions with what a household actually pays.',
    tech: ['Python', 'MCP', 'pytest', 'GitHub Actions'],
    overview: 'Price tools show the raw spot price. A Finnish household pays spot + VAT + retailer margin + network transfer fee + electricity tax, every 15 minutes.',
    approach: 'An MCP server any MCP-capable assistant can use (Claude, Cursor, VS Code with Copilot, Gemini CLI). Tools give the price right now split into its parts, today\'s and tomorrow\'s prices, and the cheapest continuous window for a job like heating the sauna.',
    steps: ['Spot prices', 'Household price model', 'MCP tools', 'Any AI assistant'],
    results: ['Unit tests and CI on every push', 'Skill evals: 7 scenarios × 3 runs against a frozen price server'],
    link: { label: 'Source on GitHub ↗', href: 'https://github.com/krathina/finland-energy-mcp' }
  },
  {
    id: 'badminton', featured: false, title: 'Badminton Score Keeper', cat: 'Mobile Apps', kind: 'mobile', where: 'Personal project · 2026',
    desc: 'A cross-platform badminton scoring app with official BWF rules, designed, built, tested and released on my own.',
    tech: ['Flutter', 'Dart', 'iOS', 'Android'],
    overview: 'Keeping score in club games should be quick, follow the official rules and work without a connection.',
    approach: 'Designed, developed, tested and released independently: singles and doubles, official BWF scoring rules, offline operation, service-court indicators, undo and match-state persistence.',
    steps: ['Start match', 'Score rally', 'Service court shown', 'Undo / resume'],
    results: ['Released on the <b>App Store</b>'],
    link: { label: 'App Store ↗', href: 'https://apps.apple.com/us/app/badminton-score-keeper/id6832364422' }
  }
];

const skills = [
  ['Engineering Leadership', 'nodes', ['People-first leadership', 'Hiring & developing talent', 'Roadmaps, OKRs & delivery', 'Release discipline', 'Global, cross-functional teams']],
  ['AI Engineering', 'code', ['MCP & agent orchestration', 'Evals for agents', 'Claude Code, Cursor, Codex', 'LiteLLM', 'Guardrails & AI security']],
  ['Quality & Reliability', 'check', ['Playwright, Cypress, Selenium', 'Appium & Maestro', 'Pact & REST Assured', 'Testkube & k6', 'Grafana, Prometheus, Sentry']],
  ['Software & Platform', 'cloud', ['Python, TypeScript, Java, Kotlin', 'Node.js & Spring Boot', 'Flutter & Dart', 'Kubernetes, Docker, Helm', 'GitLab, GitHub Actions, ArgoCD']]
];

// Rendering and routing (from the v3 prototype)
const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const icons = {
  nodes: '<rect x="3" y="8" width="6" height="6" rx="1"/><rect x="15" y="8" width="6" height="6" rx="1"/><path d="M9 11h6M12 11V4m0 10v6"/><circle cx="12" cy="3" r="1"/><circle cx="12" cy="21" r="1"/>',
  chart: '<path d="M3 3v18h18M7 16v-5m5 5V7m5 9V4"/>',
  mobile: '<rect x="6" y="2" width="12" height="20" rx="3"/><path d="M10 18h4"/>',
  code: '<path d="m8 6-6 6 6 6m8-12 6 6-6 6m-2-15-4 18"/>',
  cloud: '<path d="M6 18a4 4 0 0 1-1-8 7 7 0 0 1 13-1 4.5 4.5 0 0 1 0 9z"/>',
  check: '<path d="M12 2 3 6v6c0 5 9 10 9 10s9-5 9-10V6zM8 12l3 3 5-6"/>'
};
const icon = k => `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[k] || icons.nodes}</svg>`;
const tags = p => `<div class="tags">${p.tech.map(t => `<span class="tag">${esc(t)}</span>`).join('')}</div>`;
const card = p => `<article class="card project"><div class="cardtop">${icon(p.kind)}<span class="category">${esc(p.cat)}</span></div><h3>${esc(p.title)}</h3><p>${esc(p.desc)}</p>${tags(p)}<a class="link" href="#project/${p.id}">View case study →</a></article>`;

$('#featured').innerHTML = projects.filter(p => p.featured).map(card).join('');
$('#skillgrid').innerHTML = skills.map(s => `<article class="card skill">${icon(s[1])}<h3>${s[0]}</h3><ul>${s[2].map(t => `<li>${esc(t)}</li>`).join('')}</ul></article>`).join('');

const cats = ['All', ...new Set(projects.map(p => p.cat))];
let active = 'All';
$('#filters').innerHTML = cats.map(c => `<button class="filter" data-cat="${c}" aria-pressed="${c === 'All'}">${esc(c)}</button>`).join('');

function render() {
  const q = $('#search').value.toLowerCase().trim();
  const list = projects.filter(p => (active === 'All' || p.cat === active) && [p.title, p.desc, p.cat, ...p.tech].join(' ').toLowerCase().includes(q));
  $('#library').innerHTML = list.length ? list.map(card).join('') : '<p class="empty">No matching projects. Try another search or category.</p>';
  $('#count').textContent = list.length + ' project' + (list.length === 1 ? '' : 's');
  document.querySelectorAll('.filter').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.cat === active)));
}
$('#filters').addEventListener('click', e => { const b = e.target.closest('button'); if (b) { active = b.dataset.cat; render(); } });
$('#search').addEventListener('input', render);

function detail(p) {
  const link = p.link ? `<a class="button" href="${p.link.href}" target="_blank" rel="noopener">${esc(p.link.label)}</a>` : '';
  const note = p.where === AS ? '<p class="note">Professional work, described at CV level. No employer code, data or screenshots are shared.</p>' : '';
  return `<article class="detail"><a class="link" href="#projects">← All projects</a>
    <p class="category">${esc(p.cat)} · ${esc(p.where)}</p><h1>${esc(p.title)}</h1><p class="pagelead">${esc(p.desc)}</p>${tags(p)}
    <h2>The problem</h2><p>${esc(p.overview)}</p>
    <h2>What I did</h2><p>${esc(p.approach)}</p>
    <h2>How it works</h2><div class="flow">${p.steps.map((s, i) => `${i ? '<span>→</span>' : ''}<b>${esc(s)}</b>`).join('')}</div>
    <h2>Results</h2><ul class="results">${p.results.map(r => `<li>${r}</li>`).join('')}</ul>${note}
    <div class="actions">${link}<a class="button outline" href="#projects">Explore other projects →</a></div></article>`;
}

function route() {
  const h = location.hash.slice(1) || 'home';
  const lib = h === 'projects';
  const isDetail = h.startsWith('project/');
  $('#homeview').hidden = lib || isDetail;
  $('#projectview').hidden = !lib;
  $('#detailview').hidden = !isDetail;
  document.querySelectorAll('nav a').forEach(a => a.classList.toggle('active', a.hash === '#' + h || (a.hash === '#work' && (lib || isDetail))));
  $('#navlinks').classList.remove('open');
  $('.menu').setAttribute('aria-expanded', 'false');
  if (lib) {
    render();
    window.scrollTo({ top: 0, behavior: 'instant' });
  } else if (isDetail) {
    const p = projects.find(p => p.id === h.split('/')[1]);
    $('#detailview').innerHTML = p ? detail(p) : '<p>Project not found.</p><a class="link" href="#projects">All projects</a>';
    document.title = (p ? p.title + ' | ' : '') + 'Kalidass Rathinam';
    window.scrollTo({ top: 0, behavior: 'instant' });
    return;
  } else {
    requestAnimationFrame(() => {
      if (h === 'home') window.scrollTo({ top: 0, behavior: 'instant' });
      else document.getElementById(h)?.scrollIntoView({ behavior: 'smooth' });
    });
  }
  document.title = 'Kalidass Rathinam | Senior Engineering Manager';
}
window.addEventListener('hashchange', route);
$('.menu').addEventListener('click', () => { const o = $('#navlinks').classList.toggle('open'); $('.menu').setAttribute('aria-expanded', String(o)); });

if (matchMedia('(pointer:fine) and (prefers-reduced-motion:no-preference)').matches) {
  let pending = false, x, y;
  window.addEventListener('pointermove', e => {
    x = e.clientX; y = e.clientY;
    if (!pending) {
      pending = true;
      requestAnimationFrame(() => {
        document.documentElement.style.setProperty('--mx', x + 'px');
        document.documentElement.style.setProperty('--my', y + 'px');
        pending = false;
      });
    }
  }, { passive: true });
}
route();

// Contact form: sends to /api/contact (handled by the Cloudflare Worker in src/contact.js)
const form = $('#contactform');
const status = $('#formstatus');
const say = (text, kind) => { status.textContent = text; status.className = 'formstatus ' + (kind || ''); };

form.addEventListener('submit', async e => {
  e.preventDefault();
  let firstBad = null;
  for (const el of form.querySelectorAll('[required]')) {
    const bad = !el.value.trim() || (el.type === 'email' && !el.checkValidity());
    el.setAttribute('aria-invalid', String(bad));
    if (bad && !firstBad) firstBad = el;
  }
  if (firstBad) { say('Please fill in your name, a valid email and a message.', 'err'); firstBad.focus(); return; }

  const button = form.querySelector('button[type=submit]');
  button.disabled = true;
  say('Sending…');
  try {
    const res = await fetch(form.action, { method: 'POST', body: new FormData(form) });
    if (res.ok) { form.reset(); say('Thanks, your message was sent. I\'ll get back to you soon.', 'ok'); }
    else if (res.status === 403) say('The security check failed. Please reload the page and try again.', 'err');
    else if (res.status === 404 || res.status === 405 || res.status === 501) say('The form isn\'t connected yet (local preview). Please use LinkedIn for now.', 'err');
    else say('Sorry, the message couldn\'t be sent. Please try again or reach me on LinkedIn.', 'err');
  } catch {
    say('Sorry, the message couldn\'t be sent. Please try again or reach me on LinkedIn.', 'err');
  } finally {
    button.disabled = false;
    window.turnstile?.reset(); // a Turnstile token works once; get a fresh one for the next send
  }
});
form.addEventListener('input', e => { if (e.target.hasAttribute('aria-invalid')) e.target.removeAttribute('aria-invalid'); });
