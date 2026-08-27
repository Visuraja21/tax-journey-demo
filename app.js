const state = {
  interestResolved: false,
  gainResolved: false,
  regime: 'New',
  filed: false,
  journeyStage: 0,
  filingStep: 0,
  documents: {
    form16: null,
    ais: null,
    interest: null,
    gains: null,
  },
  form: {
    name: 'Rhea Shah',
    taxpayerId: 'DEMO-4829',
    residency: 'Resident individual',
    bank: 'Riverbank · •• 4821',
    salary: '1240000',
    interest: '18400',
    gains: '42000',
    tds: '109600',
    deduction80c: false,
    deduction80d: false,
  },
};

const pageMeta = {
  home: ['MY RETURNS', 'Your filing centre'],
  documents: ['DOCUMENTS', 'Add and check your records'],
  filing: ['FILING WORKSPACE', 'Complete your return step by step'],
  health: ['TAX HEALTH CHECK', 'A review that makes sense'],
  return: ['YOUR RETURN', 'Make an informed choice'],
  final: ['FINAL REVIEW', 'Ready when you are'],
  journey: ['AFTER FILING', 'Your return, explained'],
  inbox: ['TAX INBOX', 'Only what matters'],
};

const $ = (selector, scope = document) => scope.querySelector(selector);
const $$ = (selector, scope = document) => [...scope.querySelectorAll(selector)];

function routeTo(route) {
  $$('.screen').forEach((screen) => screen.classList.remove('active'));
  const target = $(`#screen-${route}`);
  if (!target) return;
  target.classList.add('active');
  $$('.nav-item').forEach((item) => item.classList.toggle('active', item.dataset.route === route));
  const [eyebrow, title] = pageMeta[route] || pageMeta.home;
  $('#page-eyebrow').textContent = eyebrow;
  $('#page-title').textContent = title;
  window.scrollTo({ top: 0, behavior: 'smooth' });
  closeMobileNav();
}

function showToast(message) {
  $('#toast-text').textContent = message;
  const toast = $('.toast');
  toast.classList.add('show');
  clearTimeout(window.toastTimer);
  window.toastTimer = setTimeout(() => toast.classList.remove('show'), 3400);
}

function modal(html) {
  $('#modal-body').innerHTML = html;
  $('#modal-backdrop').classList.add('open');
  $('#modal-backdrop').setAttribute('aria-hidden', 'false');
}

function closeModal() {
  $('#modal-backdrop').classList.remove('open');
  $('#modal-backdrop').setAttribute('aria-hidden', 'true');
}

function documentCount() {
  return Object.values(state.documents).filter(Boolean).length;
}

function homeTemplate() {
  const docs = documentCount();
  return `
    <div class="portal-page-head">
      <div><p class="eyebrow">TAX RETURN CENTRE · DEMO PROFILE</p><h1>Welcome back, Rhea.</h1><p>Choose a return to continue, or start a new simulated filing. Each return keeps its own documents, progress and version history.</p></div>
      <div class="head-actions"><button class="outline-button" data-action="create-revised">Create revised copy</button><button class="primary-button" data-action="new-return">Start a new return <span>→</span></button></div>
    </div>
    <div class="returns-overview">
      <section class="active-return-card">
        <div class="return-card-top"><div class="return-id"><span>ITR</span><div><p class="eyebrow">CURRENT DRAFT</p><h2>AY 2026–27 · ITR-2</h2><p>Original return · Rhea Shah · Demo taxpayer ID DEMO-4829</p></div></div><span class="version-pill">Version 3</span></div>
        <div class="return-progress"><div class="return-progress-head"><span>Filing progress</span><strong>${docs === 4 ? 'Documents added · ready to complete' : `${docs}/4 documents added`}</strong></div><div class="return-progress-track"><i style="width:${docs === 4 ? 55 : 42}%"></i></div></div>
        <div class="return-checklist"><div><span>✓</span>Return type selected</div><div><span>${docs === 4 ? '✓' : '○'}</span>Documents added</div><div><span>○</span>Review & submit</div></div>
        <div class="return-card-actions"><button class="text-button" data-action="view-version">View version history <span>↗</span></button><button class="primary-button" data-route="documents">Continue return <span>→</span></button></div>
      </section>
      <aside class="version-side"><p class="eyebrow">VERSION HISTORY</p><h2>Your work is organised, not overwritten.</h2><div class="version-line"><span>V3</span><p>Documents requested · current draft</p></div><div class="version-line"><span>V2</span><p>Income sources confirmed · today</p></div><div class="version-line"><span>V1</span><p>Original return started · 28 Jul</p></div><button class="text-button" data-action="view-version">See all versions <span>→</span></button></aside>
    </div>
    <section class="previous-returns card"><div class="section-heading"><div><p class="eyebrow">OTHER RETURNS</p><h2>Past returns and saved copies</h2></div><button class="small-link" data-action="view-version">View filing history <span>→</span></button></div><div class="return-table"><div class="return-table-row header"><span>RETURN</span><span>TYPE</span><span>STATUS</span><span>VERSION</span><span></span></div><div class="return-table-row"><div><strong>AY 2025–26</strong><small>Submitted 31 Jul 2025</small></div><span>ITR-1</span><span class="status-pill mint">Verified</span><span>Original</span><button class="quiet-button" data-action="view-previous">View</button></div><div class="return-table-row"><div><strong>AY 2024–25</strong><small>Saved historical demo</small></div><span>ITR-1</span><span class="status-pill blue">Processed</span><span>Revised · V2</span><button class="quiet-button" data-action="view-previous">View</button></div></div></section>`;
}

function documentsTemplate() {
  const documents = [
    ['form16', 'F16', 'Form 16', 'Salary and tax deducted by employer'],
    ['ais', 'AIS', 'Annual information summary', 'Income records to compare in this demo'],
    ['interest', 'INT', 'Interest certificate', 'Savings or deposit interest'],
    ['gains', 'CG', 'Capital gains statement', 'Mutual fund or share sales'],
  ];
  const cards = documents.map(([key, type, title, description]) => {
    const file = state.documents[key];
    return `<article class="document-card ${file ? 'uploaded' : ''}"><span class="doc-type">${file ? '✓' : type}</span><h3>${title}</h3><p>${file ? file : description}</p>${file ? '<span class="doc-status">Added to this simulated return</span>' : `<label>Select a demo file<input class="document-input" data-doc="${key}" type="file" accept=".pdf,.csv,.xlsx"></label>`}</article>`;
  }).join('');
  return `
    <div class="portal-page-head"><div><p class="eyebrow">STEP 1 OF 5 · DOCUMENTS</p><h1>Add your filing records.</h1><p>Use the sample set to see the completed journey, or select local files for the prototype. Files stay in this browser session and are never uploaded anywhere.</p></div><div class="head-actions"><button class="outline-button" data-action="use-demo-docs">Use sample documents</button></div></div>
    <div class="document-layout"><section class="document-panel card"><div class="section-heading"><div><p class="eyebrow">YOUR DOCUMENT CHECKLIST</p><h2>${documentCount()}/4 records added</h2></div><span class="save-indicator">✓ Saved locally</span></div><div class="document-grid">${cards}</div><div class="doc-actions"><button class="text-button" data-route="home">Save and exit</button><button class="primary-button" data-action="confirm-documents">Continue to filing workspace <span>→</span></button></div></section><aside class="doc-intro"><p class="eyebrow">WHY WE ASK</p><h3>One place to review what matters.</h3><p>Each record supports a different part of the return. The Health Check later compares the simulated amounts and asks you only about meaningful differences.</p><div class="doc-bullet"><span>01</span> We label what each record is for.</div><div class="doc-bullet"><span>02</span> You can replace or add a document anytime.</div><div class="doc-bullet"><span>03</span> You review every value before submission.</div></aside></div>`;
}

function filingContent() {
  if (state.filingStep === 0) return `<div class="form-top"><div><p class="eyebrow">STEP 2 OF 5 · ABOUT YOU</p><h2>Check your personal details.</h2><p>Start with the information that identifies this simulated return. These values are clearly marked as demo data.</p></div><span class="save-indicator">✓ Auto-saved</span></div><div class="form-section"><h3>Taxpayer information</h3><div class="portal-form-grid"><div class="field"><label>FULL NAME</label><input data-field="name" value="${state.form.name}"></div><div class="field"><label>DEMO TAXPAYER ID</label><input data-field="taxpayerId" value="${state.form.taxpayerId}"><p class="field-hint">Fictional identifier — not a PAN.</p></div><div class="field"><label>RESIDENTIAL STATUS</label><select data-field="residency"><option>${state.form.residency}</option><option>Non-resident individual</option></select></div><div class="field"><label>REFUND BANK ACCOUNT</label><select data-field="bank"><option>${state.form.bank}</option><option>Add another account</option></select><p class="field-hint">Demo account; no bank details are connected.</p></div></div></div>`;
  if (state.filingStep === 1) return `<div class="form-top"><div><p class="eyebrow">STEP 3 OF 5 · INCOME & TAX PAID</p><h2>Confirm the income we found.</h2><p>Amounts are prefilled from the sample records. You can edit them; the Health Check will flag anything that needs explanation.</p></div><span class="save-indicator">✓ Auto-saved</span></div><div class="form-section"><h3>Income sources</h3><div class="income-row"><div><strong>Salary income</strong><span>Mock Form 16</span></div><div class="field"><input data-field="salary" value="${state.form.salary}" inputmode="numeric"></div><span class="source-label">Matched</span></div><div class="income-row"><div><strong>Bank interest</strong><span>Mock interest certificate</span></div><div class="field"><input data-field="interest" value="${state.form.interest}" inputmode="numeric"></div><span class="source-label">Needs review</span></div><div class="income-row"><div><strong>Capital gain</strong><span>Mock capital gains statement</span></div><div class="field"><input data-field="gains" value="${state.form.gains}" inputmode="numeric"></div><span class="source-label">Confirm</span></div></div><div class="form-section"><h3>Tax already paid</h3><div class="portal-form-grid"><div class="field"><label>TDS SHOWN IN SALARY RECORD</label><input data-field="tds" value="${state.form.tds}" inputmode="numeric"></div></div></div>`;
  if (state.filingStep === 2) return `<div class="form-top"><div><p class="eyebrow">STEP 4 OF 5 · DEDUCTIONS</p><h2>Tell us about eligible claims.</h2><p>Only add a claim if you have the supporting proof. This demo keeps the return simple, but lets you see how deductions are captured.</p></div><span class="save-indicator">✓ Auto-saved</span></div><div class="form-section"><h3>Optional claims for the Old regime</h3><label class="deduction-option"><input type="checkbox" data-field="deduction80c" ${state.form.deduction80c ? 'checked' : ''}><span><strong>Section 80C</strong><small>Examples include eligible investments and insurance. Add only if supported by proof.</small></span></label><label class="deduction-option"><input type="checkbox" data-field="deduction80d" ${state.form.deduction80d ? 'checked' : ''}><span><strong>Section 80D</strong><small>Eligible health-insurance premiums. Review conditions before claiming.</small></span></label></div><div class="workflow-banner"><span>✦</span><div><strong>Helpful next step</strong><br>We will compare both regimes after the Health Check, so you can see how these claims affect the decision.</div></div>`;
  return `<div class="form-top"><div><p class="eyebrow">STEP 5 OF 5 · WORKSPACE SUMMARY</p><h2>You’ve completed the guided sections.</h2><p>Before you preview the return, we’ll run a short Health Check to compare the figures and surface any remaining review items.</p></div><span class="save-indicator">✓ Draft saved</span></div><div class="review-tile-grid"><div class="review-tile"><span>RETURN TYPE</span><strong>ITR-2</strong><p>Salary + investment gain</p></div><div class="review-tile"><span>DOCUMENTS</span><strong>${documentCount()}/4 added</strong><p>Local session only</p></div><div class="review-tile"><span>TOTAL INCOME</span><strong>₹12,60,400</strong><p>Mock prefilled figures</p></div><div class="review-tile"><span>TAX PAID</span><strong>₹1,09,600</strong><p>Salary record</p></div></div><div class="workflow-banner"><span>✓</span><div><strong>Next: Tax Health Check</strong><br>It will explain the interest difference and ask you to confirm the capital gain before preview.</div></div>`;
}

function filingTemplate() {
  const labels = [['About you','Personal details'],['Income & tax paid','Prefilled amounts'],['Deductions','Optional claims'],['Workspace summary','Ready to check']];
  const steps = labels.map(([label, description], index) => `<button class="${state.filingStep === index ? 'active' : index < state.filingStep ? 'done' : ''}" data-action="set-filing-step" data-step="${index}"><span class="filing-step-num">${index < state.filingStep ? '✓' : index + 1}</span><span>${label}<small>${description}</small></span></button>`).join('');
  return `<div class="portal-page-head"><div><p class="eyebrow">AY 2026–27 · ORIGINAL RETURN · ITR-2</p><h1>Filing workspace</h1><p>Complete the simple citizen-facing sections first. The prototype maps them to a return structure behind the scenes, without exposing unnecessary schedules.</p></div><div class="head-actions"><button class="outline-button" data-route="documents">Edit documents</button></div></div><div class="filing-shell"><aside class="filing-steps card">${steps}</aside><section class="filing-workarea card">${filingContent()}<div class="filing-nav">${state.filingStep === 0 ? '<button class="text-button" data-route="documents">← Back to documents</button>' : '<button class="outline-button" data-action="previous-form">← Previous</button>'}${state.filingStep === 3 ? '<button class="primary-button" data-route="health">Run Tax Health Check <span>→</span></button>' : '<button class="primary-button" data-action="next-form">Save & continue <span>→</span></button>'}</div></section></div>`;
}

function renderPortalScreens() {
  $('#screen-home').innerHTML = homeTemplate();
  let documentsScreen = $('#screen-documents');
  let filingScreen = $('#screen-filing');
  if (!documentsScreen) {
    documentsScreen = document.createElement('section');
    documentsScreen.id = 'screen-documents';
    documentsScreen.className = 'screen';
    $('#screen-home').after(documentsScreen);
  }
  if (!filingScreen) {
    filingScreen = document.createElement('section');
    filingScreen.id = 'screen-filing';
    filingScreen.className = 'screen';
    documentsScreen.after(filingScreen);
  }
  documentsScreen.innerHTML = documentsTemplate();
  filingScreen.innerHTML = filingTemplate();
}

function saveFormValues() {
  $$('[data-field]', $('#screen-filing')).forEach((field) => {
    state.form[field.dataset.field] = field.type === 'checkbox' ? field.checked : field.value;
  });
}

function enterPortal() {
  document.body.classList.add('portal-active');
  routeTo('home');
  showToast('Demo portal opened. All data stays simulated.');
}

function useDemoDocuments() {
  state.documents = {
    form16: 'Sample_Form_16_Rhea.pdf',
    ais: 'Sample_Annual_Information_Summary.pdf',
    interest: 'Sample_Interest_Certificate.pdf',
    gains: 'Sample_Capital_Gains_Statement.pdf',
  };
  renderPortalScreens();
  routeTo('documents');
  showToast('Four sample documents added to this simulated return.');
}

function confirmDocuments() {
  if (documentCount() < 4) {
    showToast(`Add ${4 - documentCount()} more record${4 - documentCount() === 1 ? '' : 's'} or use the sample set to continue.`);
    return;
  }
  renderPortalScreens();
  routeTo('filing');
  showToast('Documents saved locally. Continue with the filing workspace.');
}

function changeFilingStep(step) {
  saveFormValues();
  state.filingStep = Math.max(0, Math.min(3, step));
  renderPortalScreens();
  routeTo('filing');
}

function viewVersionHistory() {
  modal(`<p class="modal-kicker">RETURN VERSION HISTORY · SIMULATED</p><h2>Every meaningful change has a clear version.</h2><ol><li><strong>Version 3 · Current:</strong> Documents requested and income sources saved.</li><li><strong>Version 2 · Today:</strong> Income types selected; ITR-2 recommended.</li><li><strong>Version 1 · 28 Jul:</strong> Original return created from the demo profile.</li></ol><p>A real implementation would retain auditable change records, allow a revised return only when appropriate, and never overwrite a submitted return.</p><button class="primary-button modal-action" data-action="close-modal">Back to return centre</button>`);
}

function updateHealth() {
  const resolved = Number(state.interestResolved) + Number(state.gainResolved);
  const score = 82 + resolved * 9;
  if ($('#health-score')) $('#health-score').textContent = score;
  if ($('#health-title')) $('#health-title').textContent = resolved === 2 ? 'Ready to review' : resolved === 1 ? 'Looking stronger' : 'Nearly ready';
  if ($('#health-subtitle')) $('#health-subtitle').textContent = resolved === 2 ? 'Everything relevant has been checked.' : `${2 - resolved} review${2 - resolved === 1 ? '' : 's'} can make this stronger.`;
  if ($('#issues-title')) $('#issues-title').textContent = resolved === 2 ? 'Everything looks good' : `${2 - resolved} thing${2 - resolved === 1 ? '' : 's'} need attention`;
  const readiness = 73 + resolved * 10;
  if ($('#readiness-number')) $('#readiness-number').textContent = `${readiness}%`;
  if ($('.circle-progress')) $('.circle-progress').style.setProperty('--progress', readiness);
  if ($('#readiness-label')) $('#readiness-label').textContent = resolved === 2 ? 'Ready for final review' : `${3 - resolved} thing${3 - resolved === 1 ? '' : 's'} to finish`;
  if (resolved === 2 && $('#focus-list')) {
    $('#focus-list').innerHTML = `
      <article class="focus-row neutral"><div class="row-number">01</div><div class="row-content"><span class="status-pill mint">Looks good</span><h3>Your income details are confirmed</h3><p>Salary, interest and investment gain are accounted for.</p></div><button class="row-action" data-route="return">Continue <span>→</span></button></article>
      <article class="focus-row warning"><div class="row-number">02</div><div class="row-content"><span class="status-pill amber">Your choice</span><h3>Choose your tax regime</h3><p>One option may save you ₹8,900 this year.</p></div><button class="row-action" data-route="return">Compare <span>→</span></button></article>`;
  }
}

function resolveInterest() {
  if (state.interestResolved) return;
  state.interestResolved = true;
  const issue = $('#interest-issue');
  issue.classList.remove('active-issue');
  issue.classList.add('passed-card');
  issue.innerHTML = `<div class="issue-top"><span class="issue-icon mint">✓</span><div><span class="status-pill mint">Confirmed</span><h3>Bank interest updated to ₹18,400</h3><p>We included the amount you confirmed in this simulated return.</p></div><span class="passed-note">Done</span></div>`;
  updateHealth();
  showToast('Bank interest updated in this demo. One quick confirmation remains.');
}

function resolveGain() {
  if (state.gainResolved) return;
  state.gainResolved = true;
  const issue = $('#gain-issue');
  issue.classList.remove('active-issue');
  issue.classList.add('passed-card');
  issue.innerHTML = `<div class="issue-top"><span class="issue-icon mint">✓</span><div><span class="status-pill mint">Confirmed</span><h3>Investment gain confirmed</h3><p>₹42,000 is included as your mock capital gain.</p></div><span class="passed-note">Done</span></div>`;
  updateHealth();
  showToast('Investment gain confirmed. Your Tax Health Check is ready.');
}

function selectRegime(regime) {
  state.regime = regime;
  $('#new-regime-card').classList.toggle('recommended', regime === 'New');
  $('#old-regime-card').classList.toggle('recommended', regime === 'Old');
  $('#regime-status').textContent = `${regime} regime selected`;
  $('#final-regime-copy').textContent = `${regime} regime · your selected option.`;
  showToast(`${regime} regime selected for this simulated return.`);
}

function runFinalCheck() {
  if (!state.interestResolved || !state.gainResolved) {
    routeTo('health');
    showToast('Let’s finish the two quick checks first.');
    return;
  }
  modal(`<p class="modal-kicker">TAX HEALTH CHECK</p><h2>Everything looks ready.</h2><p>We checked the relevant income, tax paid, your confirmed investment gain and your ${state.regime.toLowerCase()} regime choice. This is an AI-assisted summary using mock data; it is not tax advice.</p><button class="primary-button modal-action" data-action="go-final">Review your return <span>→</span></button>`);
}

function submitReturn() {
  modal(`<p class="modal-kicker">SIMULATED SUBMISSION</p><h2>Ready to mark this return as filed?</h2><p>No data will be sent anywhere. This interaction exists to demonstrate the citizen journey after submission — verification, processing and a clearly explained next step.</p><button class="primary-button modal-action" data-action="confirm-submit">Yes, submit this demo return <span>→</span></button>`);
}

function confirmSubmit() {
  state.filed = true;
  closeModal();
  routeTo('journey');
  $('#journey-lead').textContent = 'Your simulated return was submitted and verified. Here’s what happens next, in plain language — and what, if anything, you need to do.';
  showToast('Simulated return filed and verified. Your journey has started.');
}

const journeyStates = [
  {
    status: 'Processing', label: 'We’re checking your return', statusCopy: 'Nothing is needed from you right now.',
    title: 'We’re checking the information.', copy: 'In this simulated stage, the return is being compared with records such as your salary, bank interest and tax paid. You do not need to repeatedly check a status page.',
    action: 'Nothing right now', actionCopy: 'We’ll bring any decision to your inbox.'
  },
  {
    status: 'Action required', label: 'One detail needs your attention', statusCopy: 'We found a difference we need you to review.',
    title: 'Your bank interest doesn’t match.', copy: 'We found ₹18,400 in a mock income record and ₹12,000 in your draft. Rather than showing a code, we explain what changed and point you to the one decision that matters.',
    action: 'Review the ₹6,400 difference', actionCopy: 'This takes about 2 minutes in the Health Check.'
  },
  {
    status: 'Refund issued', label: 'Your refund is on its way', statusCopy: 'The simulated refund has been sent to your bank.',
    title: 'Your return was processed.', copy: 'The simulated assessment is complete. The estimated refund of ₹18,420 has been issued to the validated bank account in this scenario.',
    action: 'Nothing right now', actionCopy: 'Keep this timeline for clarity; report a problem only if the money does not arrive.'
  }
];

function updateJourney() {
  const current = journeyStates[state.journeyStage];
  $('#journey-status').textContent = current.status;
  $('#journey-status').className = `status-pill ${state.journeyStage === 1 ? 'coral' : state.journeyStage === 2 ? 'mint' : 'blue'}`;
  $('#journey-status-label').textContent = current.label;
  $('#journey-status-copy').textContent = current.statusCopy;
  $('#now-title').textContent = current.title;
  $('#now-copy').textContent = current.copy;
  $('#next-action-title').textContent = current.action;
  $('#next-action-copy').textContent = current.actionCopy;
  if (state.journeyStage === 1) $('#journey-status').classList.add('coral');
  const activeStep = state.journeyStage === 0 ? 2 : state.journeyStage === 1 ? 3 : 4;
  const steps = [
    ['28 Jul', 'Filed', 'Your return was received.', '✓'],
    ['28 Jul', 'Verified', 'You confirmed it was yours.', '✓'],
    ['Now', 'Processing', 'We’re comparing records.', '◌'],
    ['Next', 'Decision', 'Refund or an action.', '○'],
    ['Then', 'Money / action', 'Clear next steps.', '₹'],
  ];
  $('#timeline').innerHTML = steps.map((step, index) => {
    const stepClass = index < activeStep ? 'complete' : index === activeStep ? 'active' : '';
    const lineClass = index < activeStep ? 'complete' : index === activeStep ? 'active' : '';
    const after = index < steps.length - 1 ? `<span class="timeline-line ${lineClass}"></span>` : '';
    return `<article class="timeline-step ${stepClass}"><i>${step[3]}</i><small>${step[0]}</small><strong>${step[1]}</strong><p>${step[2]}</p></article>${after}`;
  }).join('');
}

function cycleJourney() {
  state.journeyStage = (state.journeyStage + 1) % journeyStates.length;
  updateJourney();
  const messages = ['Showing the processing stage.', 'Showing an explained action scenario.', 'Showing the refund outcome.'];
  showToast(messages[state.journeyStage]);
}

function showAIReason() {
  modal(`<p class="modal-kicker">FILING ASSISTANT · PLAIN LANGUAGE</p><h2>Why we surface this</h2><p>Bank interest can be taxable income. In a real experience, a safe system would compare authorised records, explain only meaningful differences, and ask you to confirm before changing a return.</p><div class="ai-explains"><span>✦</span><p><strong>What AI does here:</strong> turn tax language and mismatched records into a clear, reviewable next step. It does not make the tax decision for you.</p></div><button class="primary-button modal-action" data-action="close-modal">Got it</button>`);
}

function showExplainer() {
  modal(`<p class="modal-kicker">HOW THIS PROTOTYPE WORKS</p><h2>Clarity before complexity.</h2><ol><li>We build a simple picture from simulated salary, interest and investment records.</li><li>A Tax Health Check prioritises only the differences that need you.</li><li>You see a transparent regime comparison and review every important decision.</li><li>After simulated filing, the journey explains status, meaning and the next action.</li></ol><p>There is no official connection, personal-data access, payment, OTP or live filing here.</p><button class="primary-button modal-action" data-action="close-modal">Continue exploring <span>→</span></button>`);
}

function showDemo() {
  modal(`<p class="modal-kicker">HACKATHON DEMO FLOW</p><h2>Complete filing, from entry to outcome.</h2><p>Jump to a portal step, or start at the return centre.</p><div class="demo-steps"><button class="demo-step" data-action="demo-route" data-target="home"><span>01</span>Return centre</button><button class="demo-step" data-action="demo-route" data-target="documents"><span>02</span>Submit documents</button><button class="demo-step" data-action="demo-route" data-target="filing"><span>03</span>Filing workspace</button><button class="demo-step" data-action="demo-route" data-target="health"><span>04</span>Health Check</button><button class="demo-step" data-action="demo-route" data-target="return"><span>05</span>Preview & review</button><button class="demo-step" data-action="demo-final"><span>06</span>Submit & track</button></div>`);
}

function openAssistant() {
  modal(`<p class="modal-kicker">FILING ASSISTANT</p><h2>What is a tax regime?</h2><p>A tax regime is one of two ways tax can be calculated. The New regime generally has different rates and fewer deductions; the Old regime can work better if you have eligible deductions. The best fit depends on your own details.</p><div class="ai-explains"><span>✦</span><p><strong>For this demo:</strong> the New regime is estimated to save ₹8,900. We show the assumptions so Rhea can still decide.</p></div><button class="primary-button modal-action" data-route="return">Compare both options <span>→</span></button>`);
}

function customInterest() {
  modal(`<p class="modal-kicker">BANK INTEREST · SIMULATED EDIT</p><h2>Enter the amount you want to review.</h2><p>Use your own amount in a real product only after checking the relevant statement. This is a demo-only interaction.</p><input class="custom-input" id="custom-interest" value="18400" inputmode="numeric" aria-label="Bank interest amount"><button class="primary-button modal-action" data-action="save-custom-interest">Save amount <span>→</span></button>`);
}

function toggleIssue(id) {
  const issue = $(id);
  const explainer = $('.issue-explainer', issue);
  if (!explainer) return;
  explainer.classList.toggle('hidden');
  const button = $('.expand-button', issue);
  if (button) button.textContent = explainer.classList.contains('hidden') ? '⌄' : '⌃';
}

function filterInbox(filter, button) {
  $$('.tab').forEach((tab) => tab.classList.remove('active'));
  button.classList.add('active');
  $$('.inbox-item').forEach((item) => {
    item.classList.toggle('hidden', filter !== 'all' && !(filter === 'action' ? item.classList.contains('action') : !item.classList.contains('action')));
  });
}

function closeMobileNav() {
  $('.sidebar').classList.remove('open');
  $('.mobile-nav-overlay').classList.remove('show');
}

document.addEventListener('click', (event) => {
  const routeButton = event.target.closest('[data-route]');
  if (routeButton) {
    routeTo(routeButton.dataset.route);
    return;
  }
  const actionElement = event.target.closest('[data-action]');
  if (actionElement) {
    const action = actionElement.dataset.action;
    const actions = {
      'enter-portal': enterPortal,
      'new-return': () => routeTo('documents'),
      'create-revised': () => modal(`<p class="modal-kicker">REVISED RETURN · CONCEPT FLOW</p><h2>Create a clean revised copy.</h2><p>This prototype keeps the original version intact and would create a new, clearly labelled copy for review. A real filing system would enforce the relevant eligibility and timing rules before allowing this step.</p><button class="primary-button modal-action" data-action="close-modal">Back to return centre</button>`),
      'view-version': viewVersionHistory,
      'view-previous': () => modal(`<p class="modal-kicker">HISTORICAL RETURN · DEMO</p><h2>This return is already complete.</h2><p>Past returns remain distinct from the current draft. This prevents a citizen from accidentally editing a filed record while still making history easy to find.</p><button class="primary-button modal-action" data-action="close-modal">Close</button>`),
      'use-demo-docs': useDemoDocuments,
      'confirm-documents': confirmDocuments,
      'set-filing-step': () => changeFilingStep(Number(actionElement.dataset.step)),
      'previous-form': () => changeFilingStep(state.filingStep - 1),
      'next-form': () => changeFilingStep(state.filingStep + 1),
      'open-help': showExplainer,
      'open-explainer': showExplainer,
      'close-modal': closeModal,
      'open-demo': showDemo,
      'ask-assistant': openAssistant,
      'toggle-interest': () => toggleIssue('#interest-issue'),
      'toggle-gain': () => toggleIssue('#gain-issue'),
      'confirm-interest': resolveInterest,
      'confirm-gain': resolveGain,
      'custom-interest': customInterest,
      'save-custom-interest': () => { const value = $('#custom-interest').value || '18,400'; closeModal(); resolveInterest(); showToast(`Bank interest set to ₹${Number(value).toLocaleString('en-IN')} in this demo.`); },
      'open-ai-reason': showAIReason,
      'select-new': () => selectRegime('New'),
      'select-old': () => selectRegime('Old'),
      'show-calculation': () => modal(`<p class="modal-kicker">SIMULATED CALCULATION</p><h2>How the comparison is framed</h2><p>We start with ₹12,60,400 of mock income, include the ₹42,000 confirmed investment gain and compare the two regime rules using this demo’s assumptions. The New regime estimate is ₹91,180; the Old regime estimate is ₹1,00,080.</p><p>This is a transparent prototype calculation — not live tax advice or a definitive assessment.</p><button class="primary-button modal-action" data-action="close-modal">Back to comparison</button>`),
      'run-final-check': runFinalCheck,
      'go-final': () => { closeModal(); routeTo('final'); },
      'submit-return': submitReturn,
      'confirm-submit': confirmSubmit,
      'cycle-journey': cycleJourney,
      'toggle-notifications': () => routeTo('inbox'),
      'demo-route': () => { closeModal(); routeTo(actionElement.dataset.target); },
      'demo-final': () => { closeModal(); resolveInterest(); resolveGain(); routeTo('final'); },
    };
    if (actions[action]) actions[action]();
    return;
  }
  const tab = event.target.closest('.tab');
  if (tab) filterInbox(tab.dataset.inbox, tab);
});

$('.mobile-menu').addEventListener('click', () => {
  $('.sidebar').classList.add('open');
  $('.mobile-nav-overlay').classList.add('show');
});
$('.mobile-nav-overlay').addEventListener('click', closeMobileNav);
$('#modal-backdrop').addEventListener('click', (event) => { if (event.target.id === 'modal-backdrop') closeModal(); });
document.addEventListener('keydown', (event) => { if (event.key === 'Escape') closeModal(); });
document.addEventListener('input', (event) => {
  const field = event.target.closest('[data-field]');
  if (!field) return;
  state.form[field.dataset.field] = field.type === 'checkbox' ? field.checked : field.value;
});
document.addEventListener('change', (event) => {
  const documentInput = event.target.closest('.document-input');
  if (documentInput && documentInput.files && documentInput.files[0]) {
    state.documents[documentInput.dataset.doc] = documentInput.files[0].name;
    renderPortalScreens();
    routeTo('documents');
    showToast(`${documentInput.files[0].name} added locally to this demo.`);
  }
});

renderPortalScreens();
updateHealth();
updateJourney();
