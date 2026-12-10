const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

// Fortexa demo data: response actions update this browser prototype only.
const incidentData = {
  signin: {
    title: 'Review this sign-in', icon: '↗',
    intro: 'A login to alex@northstar.co came from Warsaw, Poland. Alex usually signs in from London.',
    detail: '<strong>Account:</strong> alex@northstar.co &nbsp; <strong>Risk:</strong> High &nbsp; <strong>Time:</strong> 12 minutes ago',
    options: [
      ['secure', 'Secure the account', 'Sign Alex out everywhere and require a password reset at the next sign-in.'],
      ['revoke', 'Revoke this sign-in', 'End the unfamiliar session. Alex can sign in again after confirming their identity.'],
      ['dismiss', 'Mark as expected', 'Record that this sign-in is recognized. No account changes will be made.']
    ]
  },
  device: {
    title: 'Check device protection', icon: '▣',
    intro: 'Security protection appears paused on DESIGN-MAC-04. The device was last seen two hours ago.',
    detail: '<strong>Device:</strong> DESIGN-MAC-04 &nbsp; <strong>Owner:</strong> Sam Lee &nbsp; <strong>Status:</strong> Needs attention',
    options: [
      ['notify', 'Ask Sam to reconnect protection', 'Send the device owner a reminder with steps to restore protection.'],
      ['isolate', 'Temporarily isolate device', 'Block the device from company resources until protection is restored. This may interrupt work.'],
      ['dismiss', 'Mark as being handled', 'Keep the alert visible in activity, but remove it from the urgent queue.']
    ]
  },
  exposure: {
    title: 'Review data exposure', icon: '◎',
    intro: 'One company email address appeared in a public data leak. No password was found in this result.',
    detail: '<strong>Account:</strong> taylor@northstar.co &nbsp; <strong>Finding:</strong> Email address exposed',
    options: [
      ['notify', 'Notify Taylor and share guidance', 'Send a private alert with steps to check the account and watch for targeted phishing.'],
      ['secure', 'Require a password reset', 'Require a new password at the next sign-in as a precaution.'],
      ['dismiss', 'Mark as reviewed', 'Record that you reviewed this exposure and keep it in the activity log.']
    ]
  },
  mfa: {
    title: 'Turn on multi-factor authentication', icon: '♙',
    intro: 'One company account does not have multi-factor authentication enabled. Adding a second sign-in step helps protect it if a password is stolen.',
    detail: '<strong>Account:</strong> finance@northstar.co &nbsp; <strong>Service:</strong> Microsoft 365',
    options: [
      ['guide', 'Send setup instructions', 'Email the account owner a step-by-step setup guide. Their access will not change now.'],
      ['enforce', 'Require MFA at next sign-in', 'The owner must set up MFA before accessing company email again.'],
      ['dismiss', 'Remind me later', 'Keep this recommendation on the dashboard.']
    ]
  },
  updates: {
    title: 'Review device updates', icon: '⌁',
    intro: 'Two managed devices have security updates waiting. Review the devices before asking their owners to install updates.',
    detail: '<strong>Devices:</strong> DESIGN-MAC-04, SALES-LAPTOP-02 &nbsp; <strong>Impact:</strong> Restart may be needed',
    options: [
      ['notify', 'Ask owners to install updates', 'Send each device owner a reminder. Updates will not install automatically.'],
      ['schedule', 'Schedule updates tonight', 'Queue updates for the selected devices outside normal working hours.'],
      ['dismiss', 'Review later', 'Keep the recommendation in your quick wins list.']
    ]
  }
};

const sectionData = {
  alerts: ['Alerts', 'A clear queue of events that may need your attention.', [['High priority', 'Unusual sign-in · alex@northstar.co · Warsaw, Poland', 'Review'], ['Medium priority', 'Protection paused · DESIGN-MAC-04', 'Review'], ['Low priority', 'Email found in public data leak · 1 employee', 'Review']]],
  devices: ['Device protection', 'See which company devices are protected and which need an update.', [['Protected', '24 devices have active endpoint protection', 'View devices'], ['Needs attention', '2 devices need a security check', 'Review devices'], ['Last check', 'Device status checked today at 9:42 AM', 'Refresh status']]],
  identity: ['Identity & access', 'Review account security, sign-in activity, and multi-factor authentication.', [['MFA coverage', '17 of 18 accounts have MFA enabled', 'Improve coverage'], ['Risky sign-in', 'One unfamiliar location detected today', 'Review alert'], ['Access review', '2 administrator accounts · last reviewed 6 days ago', 'Review access']]],
  cloud: ['Cloud security', 'A single view of connected cloud accounts and their security checks.', [['Microsoft 365', 'Connected · 3 recommended checks', 'View checks'], ['Google Workspace', 'Not connected', 'Connect service'], ['Cloud storage', 'Sharing links reviewed today', 'Review sharing']]],
  recovery: ['Backup & recovery', 'Know what is backed up and how to recover if something goes wrong.', [['Backup health', '92% of critical data has a recent backup', 'View status'], ['Last backup', 'Today at 9:24 AM · completed', 'View history'], ['Recovery plan', 'Last reviewed 23 days ago', 'Review plan']]],
  team: ['Team awareness', 'Help employees spot suspicious messages and build safer habits.', [['Training', '14 of 18 employees completed the latest module', 'View progress'], ['Phishing practice', 'Last exercise sent 3 weeks ago', 'Plan exercise'], ['New starter', '4-minute security basics are ready to share', 'Share guide']]],
  assets: ['Company asset inventory', 'Keep track of the devices, accounts, and services used by your business.', [['Managed devices', '26 devices found · 24 protected', 'View devices'], ['Company accounts', '18 accounts across 2 identity providers', 'View accounts'], ['Cloud services', '7 services connected or discovered', 'Review services']]],
  ai: ['AI agent security', 'See known AI agents and control their access at connected enforcement points.', [['Known agents', '3 approved agents identified in connected services', 'View agents'], ['Access policy', '2 agents have limited data access', 'Review policy'], ['Coverage', 'Controls apply to connected accounts and managed devices', 'View coverage']]],
  settings: ['Workspace settings', 'Manage your Fortexa workspace and connected services.', [['Company profile', 'Northstar Studio · 18 team members', 'Edit profile'], ['Integrations', '2 services connected', 'Manage connections'], ['Notifications', 'Email alerts enabled for high-risk events', 'Edit preferences']]],
  recommendations: ['Security recommendations', 'Practical steps prioritized by impact and effort.', [['Quick win', 'Turn on MFA for finance@northstar.co', 'Fix it'], ['Device health', 'Update 2 devices with security patches', 'Review'], ['Backup coverage', 'Check backup coverage for shared folders', 'Review']]],
  reports: ['Security report', 'A simple summary of your security posture and recent improvements.', [['Security score', '86 out of 100 · up 4 points this month', 'View details'], ['Open actions', '3 recommendations are waiting for review', 'Review actions'], ['Export', 'Download a sample monthly report', 'Download']]]
};

const backdrop = $('#modalBackdrop');
const confirmButton = $('#confirmResponse');
let selectedAction = null;
let currentIncident = null;
let toastTimer;

function showToast(message) {
  $('#toastMessage').textContent = message;
  $('#toast').classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => $('#toast').classList.remove('show'), 2800);
}

function openResponse(key) {
  const item = incidentData[key];
  if (!item) return;
  currentIncident = key;
  selectedAction = null;
  $('#modalIcon').textContent = item.icon;
  $('#modalTitle').textContent = item.title;
  $('#modalDescription').textContent = item.intro;
  $('#responseDetail').innerHTML = item.detail;
  $('#responseOptions').innerHTML = item.options.map(([id, title, description]) => `<button class="response-option" data-option="${id}"><span class="option-radio"></span><span class="option-copy"><strong>${title}</strong><small>${description}</small></span></button>`).join('');
  confirmButton.disabled = true;
  confirmButton.textContent = 'Choose an action';
  backdrop.hidden = false;
  document.body.style.overflow = 'hidden';
  $('#modalClose').focus();
}

function closeResponse() {
  backdrop.hidden = true;
  document.body.style.overflow = '';
}

function actionLabel(key, action) {
  const option = incidentData[key]?.options.find(([id]) => id === action);
  return option?.[1] || 'Complete action';
}

function resolveAlert(key, increaseScore = false) {
  const row = $(`[data-alert-row="${key}"]`);
  if (row) row.remove();
  if (key === 'signin') $('#incident-card')?.remove();
  const metric = $('#alertMetric');
  if (metric) {
    const count = Math.max(0, Number.parseInt(metric.textContent, 10) - 1);
    metric.innerHTML = `${count} <span class="metric-delta">${count === 0 ? '✓' : ''}</span>`;
  }
  if (increaseScore) {
    const score = $('#scoreNumber');
    if (score) {
      const current = Number.parseInt(score.textContent, 10);
      if (current < 100) score.innerHTML = `${current + 1}<span>/100</span>`;
    }
  }
}

function applyResponse() {
  if (!currentIncident || !selectedAction) return;
  const label = actionLabel(currentIncident, selectedAction);
  if (['secure', 'revoke', 'isolate', 'enforce', 'dismiss'].includes(selectedAction)) {
    resolveAlert(currentIncident, selectedAction !== 'dismiss');
  }
  closeResponse();
  showToast(`${label} — demo action recorded`);
  currentIncident = null;
}

function renderSection(page) {
  const section = sectionData[page];
  if (!section) return;
  $('#crumbPage').textContent = section[0];
  $('#pageContent').innerHTML = `<section class="welcome-row"><div><div class="eyebrow"><span class="spark">✦</span> FORTEXA WORKSPACE</div><h1>${section[0]}</h1><p class="welcome-copy">${section[1]}</p></div><button class="outline-button" data-nav="overview">← Back to overview</button></section><section class="section-page-grid"><article class="panel section-intro"><div class="section-intro-mark">✦</div><div><h2>${section[0]} at a glance</h2><p>${section[1]} This preview uses sample data; connect a service to see live results.</p></div><span class="preview-badge">PREVIEW</span></article><div class="section-cards">${section[2].map(([label, description, action], index) => `<article class="panel section-card"><div class="section-card-top"><span class="section-status ${index === 1 ? 'attention' : ''}">${index === 1 ? '!' : '✓'}</span><span>${label}</span></div><p>${description}</p><button class="small-action" data-section-action="${action}">${action} <span>→</span></button></article>`).join('')}</div><article class="panel section-footnote"><span>ⓘ</span><div><strong>Demo workspace</strong><p>Fortexa’s live monitoring and response features will work after service integrations are connected. This page is a clickable product prototype with illustrative data.</p></div></article></section>`;
}

function selectPage(page) {
  $$('.nav-item[data-page]').forEach(button => button.classList.toggle('active', button.dataset.page === page));
  if (page === 'overview') {
    location.reload();
    return;
  }
  renderSection(page);
  $('#sidebar').classList.remove('open');
}

document.addEventListener('click', event => {
  const response = event.target.closest('.response-trigger');
  if (response) return openResponse(response.dataset.alert);
  const nav = event.target.closest('[data-nav], .nav-item[data-page]');
  if (nav) return selectPage(nav.dataset.nav || nav.dataset.page);
  const option = event.target.closest('.response-option');
  if (option) {
    $$('.response-option').forEach(item => item.classList.toggle('selected', item === option));
    selectedAction = option.dataset.option;
    confirmButton.disabled = false;
    confirmButton.textContent = actionLabel(currentIncident, selectedAction);
    return;
  }
  const dismiss = event.target.closest('[data-dismiss]');
  if (dismiss) {
    resolveAlert(dismiss.dataset.dismiss, false);
    showToast('Thanks — we marked this sign-in as expected (demo only).');
    return;
  }
  const action = event.target.closest('[data-action]');
  if (action) return openResponse(action.dataset.action);
  const sectionAction = event.target.closest('[data-section-action]');
  if (sectionAction) {
    const label = sectionAction.dataset.sectionAction;
    const key = label.toLowerCase().includes('mfa') || label.toLowerCase().includes('fix it') ? 'mfa' : label.toLowerCase().includes('update') ? 'updates' : null;
    if (key) return openResponse(key);
    return showToast(`${label} is available after connecting a service.`);
  }
  if (event.target.id === 'reportBtn') showToast('Sample report ready — live reports need a connected workspace.');
  if (event.target.id === 'supportBtn') showToast('Support request started — add your contact details in workspace settings.');
  if (event.target.id === 'helpBtn') showToast('Tip: select an alert to see a guided response.');
  if (event.target.id === 'notificationBtn') showToast('You have 3 sample alerts to review.');
  if (event.target.id === 'confirmResponse') applyResponse();
  if (event.target.id === 'cancelResponse' || event.target.id === 'modalClose' || event.target === backdrop) closeResponse();
  if (event.target.id === 'menuToggle') $('#sidebar').classList.toggle('open');
});

document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && !backdrop.hidden) closeResponse();
  if (event.key === 'Escape') $('#sidebar').classList.remove('open');
});
