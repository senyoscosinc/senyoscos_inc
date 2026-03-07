/* Dynamically render the configurator UI and wire up behavior.
   This script creates the entire form inside #configurator-root so HTML
   markup does not need to be maintained manually. */

// Initialize EmailJS (public user ID). Consider moving this to configuration.
if (window.emailjs && typeof emailjs.init === 'function') {
  emailjs.init('HcGcz1RIocWPAWtSn');
}

// Data models
const projectBasePrices = {
  'Websites & Web Apps': {
    'Portfolio Basic': 1300,
    'Portfolio Standard': 3500,
    'Corporate': 5000,
    'Membership': 13000
  },
  'E-Commerce Platforms': {
    'Basic': 1700,
    'Advanced': 2800,
    'Pro': 5000
  },
  'Mobile Apps': {
    'Commerce': 5000,
    'Fintech': 7000,
    'Service': 6000
  },
  'Enterprise Software': 20000
};

const projectFeatures = {
  'Websites & Web Apps': [
    {name: 'Landing Page', price: 1000},
    {name: 'Responsive Design', price: 1500},
    {name: 'SEO Optimization', price: 1200}
  ],
  'E-Commerce Platforms': [
    {name: 'Shopping Cart', price: 2000},
    {name: 'Payment Gateway', price: 2500},
    {name: 'Inventory Management', price: 3000}
  ],
  'Mobile Apps': [
    {name: 'Push Notifications', price: 1500},
    {name: 'Offline Mode', price: 2000},
    {name: 'App Store Deployment', price: 2500}
  ],
  'Enterprise Software': [
    {name: 'Multi-user Roles', price: 4000},
    {name: 'Cloud Integration', price: 5000},
    {name: 'Custom Analytics', price: 4500}
  ]
};

// Map short labels shown in UI to the keys in the data model
const labelToKey = {
  'Website': 'Websites & Web Apps',
  'Web App': 'Websites & Web Apps',
  'Mobile App': 'Mobile Apps',
  'E-Commerce': 'E-Commerce Platforms',
  'Enterprise': 'Enterprise Software'
};

let state = {
  selectedProjectKey: null,
  selectedSubType: null
};

function createElement(tag, attrs = {}, children = []) {
  const el = document.createElement(tag);
  Object.entries(attrs).forEach(([k, v]) => {
    if (k === 'class') el.className = v;
    else if (k === 'html') el.innerHTML = v;
    else el.setAttribute(k, v);
  });
  children.forEach(c => el.appendChild(c));
  return el;
}

function formatCurrency(n) {
  return `GHS ${n.toLocaleString('en-GH', {minimumFractionDigits:2})}`;
}

function renderConfigurator() {
  const root = document.getElementById('configurator-root');
  if (!root) return;

  // Build form
  const form = createElement('form', {id: 'quote-form', class: 'quote-form'});

  // Left column
  const left = createElement('div', {class: 'quote-form-left'});
  const projectSelector = createElement('div', {class: 'project-type-selector'});
  projectSelector.appendChild(createElement('label', {html: 'Select Your Project Type'}));
  const grid = createElement('div', {class: 'project-type-grid'});

  Object.keys(labelToKey).forEach(label => {
    const card = createElement('div', {class: 'project-type'});
    card.appendChild(createElement('div', {class: 'project-icon'}));
    card.appendChild(createElement('p', {html: label}));
    card.addEventListener('click', () => handleProjectClick(label));
    grid.appendChild(card);
  });

  projectSelector.appendChild(grid);

  // Sub-type placeholder
  const subTypeSection = createElement('div', {id: 'sub-type-section', style: 'display:none;'});
  subTypeSection.appendChild(createElement('label', {id: 'sub-type-label', html: 'Choose subtype:'}));
  const subSelect = createElement('select', {id: 'sub-type-select', name: 'subtype'});
  subTypeSection.appendChild(subSelect);

  const estimated = createElement('div', {class: 'estimated-cost'});
  estimated.appendChild(createElement('h2', {class: 'text-2xl font-bold text-white mb-2', html: 'Estimated Project Cost'}));
  estimated.appendChild(createElement('h1', {html: formatCurrency(0)}));
  estimated.appendChild(createElement('p', {html: '*Final pricing may vary based on detailed requirements'}));

  left.appendChild(projectSelector);
  left.appendChild(subTypeSection);
  left.appendChild(estimated);

  // Right column
  const right = createElement('div', {class: 'quote-form-right'});
  const featuresSection = createElement('div', {id: 'features-section', class: 'features-section'});
  featuresSection.appendChild(createElement('label', {html: 'Required Features'}));
  const featuresContainer = createElement('div', {class: 'feature-options'});
  featuresSection.appendChild(featuresContainer);

  const timelineDiv = createElement('div', {class: 'timeline'});
  const timelineInner = createElement('div');
  timelineInner.appendChild(createElement('label', {html: 'Timeline'}));
  const timelineSelect = createElement('select', {name: 'timeline'});
  timelineSelect.innerHTML = `
    <option value="rush">Rush (2-4 weeks) +25%</option>
    <option value="standard" selected>Standard (6-12 weeks)</option>
    <option value="flexible">Flexible (3-6 months) -10%</option>
  `;
  timelineInner.appendChild(timelineSelect);
  timelineDiv.appendChild(timelineInner);

  right.appendChild(featuresSection);
  right.appendChild(timelineDiv);

  // Contact section and submit
  const contactNote = createElement('p', {html: 'Want a more detailed and comprehensive quote? Request a callback'});
  const callback = createElement('div', {class: 'callback'});
  const nameDiv = createElement('div');
  nameDiv.appendChild(createElement('label', {html: 'Name *'}));
  nameDiv.appendChild(createElement('input', {type: 'text', name: 'name', required: 'required', placeholder: 'Enter your full name'}));
  const phoneDiv = createElement('div');
  phoneDiv.appendChild(createElement('label', {html: 'Phone *'}));
  phoneDiv.appendChild(createElement('input', {type: 'tel', name: 'phone', required: 'required', placeholder: 'Enter your phone number'}));
  const emailDiv = createElement('div');
  emailDiv.appendChild(createElement('label', {html: 'Email *'}));
  emailDiv.appendChild(createElement('input', {type: 'email', name: 'email', required: 'required', placeholder: 'Enter your email address'}));
  callback.appendChild(nameDiv);
  callback.appendChild(phoneDiv);
  callback.appendChild(emailDiv);

  const submitBtn = createElement('button', {type: 'submit', class: 'cta-btn', html: 'Get Detailed Quote & Consultation'});

  // Layout assembly
  const columns = createElement('div');
  columns.appendChild(left);
  columns.appendChild(right);
  form.appendChild(columns);
  form.appendChild(contactNote);
  form.appendChild(callback);
  form.appendChild(submitBtn);

  root.appendChild(form);

  // Wire up behaviour after DOM creation
  const elems = {
    form,
    projectTypeCards: root.querySelectorAll('.project-type'),
    subTypeSection,
    subTypeLabel: subTypeSection.querySelector('#sub-type-label'),
    subTypeSelect: subTypeSection.querySelector('#sub-type-select'),
    featuresContainer,
    timelineSelect: root.querySelector('select[name="timeline"]'),
    estimatedCostDisplay: estimated.querySelector('h1')
  };

  elems.projectTypeCards.forEach(card => {
    card.addEventListener('click', () => handleProjectClick(card.querySelector('p').textContent));
  });

  elems.subTypeSelect.addEventListener('change', () => {
    state.selectedSubType = elems.subTypeSelect.value;
    calculateCost(elems);
  });

  elems.timelineSelect.addEventListener('change', () => calculateCost(elems));

  elems.form.addEventListener('submit', (e) => handleSubmit(e, elems));

  // select default
  const firstLabel = Object.keys(labelToKey)[0];
  handleProjectClick(firstLabel);
}

function handleProjectClick(label) {
  const key = labelToKey[label];
  state.selectedProjectKey = key;

  // update UI selection classes
  document.querySelectorAll('#configurator-root .project-type').forEach(pt => {
    pt.classList.toggle('selected', pt.querySelector('p').textContent === label);
    pt.classList.toggle('active', pt.querySelector('p').textContent === label);
  });

  // populate sub-type if available
  const subSection = document.getElementById('sub-type-section');
  const subSelect = document.getElementById('sub-type-select');
  if (projectBasePrices[key] && typeof projectBasePrices[key] === 'object') {
    subSection.style.display = 'block';
    subSelect.innerHTML = '';
    Object.keys(projectBasePrices[key]).forEach(sub => {
      const opt = document.createElement('option');
      opt.value = sub;
      opt.textContent = sub;
      subSelect.appendChild(opt);
    });
    state.selectedSubType = subSelect.value;
  } else {
    subSection.style.display = 'none';
    state.selectedSubType = null;
  }

  // render features
  renderFeaturesForKey(key);
  calculateCost({
    featuresContainer: document.querySelector('#configurator-root .feature-options'),
    timelineSelect: document.querySelector('#configurator-root select[name="timeline"]'),
    estimatedCostDisplay: document.querySelector('#configurator-root .estimated-cost h1')
  });
}

function renderFeaturesForKey(key) {
  const container = document.querySelector('#configurator-root .feature-options');
  container.innerHTML = '';
  const features = projectFeatures[key] || [];
  features.forEach((f, i) => {
    const wrap = document.createElement('div');
    wrap.className = 'feature';
    wrap.innerHTML = `<input type="checkbox" id="feature-${i}" data-price="${f.price}"><label for="feature-${i}">${f.name}</label><span>GHS ${f.price}</span>`;
    container.appendChild(wrap);
    wrap.querySelector('input').addEventListener('change', () => calculateCost({featuresContainer: container, timelineSelect: document.querySelector('#configurator-root select[name="timeline"]'), estimatedCostDisplay: document.querySelector('#configurator-root .estimated-cost h1')}));
  });
}

function calculateCost(elems) {
  const featuresContainer = elems.featuresContainer;
  const timelineSelect = elems.timelineSelect;
  const estimatedCostDisplay = elems.estimatedCostDisplay;

  if (!state.selectedProjectKey) {
    estimatedCostDisplay.textContent = formatCurrency(0);
    return;
  }

  let basePrice = 0;
  const base = projectBasePrices[state.selectedProjectKey];
  if (typeof base === 'object') {
    basePrice = base[state.selectedSubType] || 0;
  } else {
    basePrice = base || 0;
  }

  const checked = Array.from(featuresContainer.querySelectorAll('input:checked'));
  const featuresTotal = checked.reduce((s, c) => s + Number(c.dataset.price || 0), 0);

  let total = basePrice + featuresTotal;
  const timelineValue = timelineSelect.value;
  if (timelineValue === 'rush') total *= 1.25;
  if (timelineValue === 'flexible') total *= 0.9;

  estimatedCostDisplay.textContent = formatCurrency(total);
}

function handleSubmit(e, elems) {
  e.preventDefault();
  const form = elems.form;
  const data = new FormData(form);
  const name = data.get('name');
  const phone = data.get('phone');
  const email = data.get('email');
  const timeline = data.get('timeline');

  const featuresSelected = Array.from(document.querySelectorAll('#configurator-root .feature input:checked')).map(i => i.closest('.feature').querySelector('label').textContent).join(', ') || 'None';

  const templateParams = {
    name,
    phone,
    email,
    projectType: state.selectedProjectKey || 'Not selected',
    subType: state.selectedSubType || 'N/A',
    features: featuresSelected,
    timeline,
    estimatedCost: document.querySelector('#configurator-root .estimated-cost h1').textContent
  };

  // send both emails and show outcome only after both complete
  const service = 'service_w528ysb';
  const companyTpl = 'template_jo3vdxo';
  const clientTpl = 'template_client';

  const sendCompany = window.emailjs ? emailjs.send(service, companyTpl, templateParams) : Promise.resolve();
  const sendClient = window.emailjs ? emailjs.send(service, clientTpl, {...templateParams, to_email: email}) : Promise.resolve();

  Promise.all([sendCompany, sendClient]).then(() => {
    alert('Quote submitted successfully! Emails sent.');
    form.reset();
    // reset ui
    state.selectedProjectKey = null;
    state.selectedSubType = null;
    document.getElementById('configurator-root').innerHTML = '';
    renderConfigurator();
  }).catch(err => {
    console.error('Email error', err);
    alert('There was an error sending your quote. Please try again later.');
  });
}

// Kick off render on DOMContentLoaded
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', renderConfigurator);
} else {
  renderConfigurator();
}