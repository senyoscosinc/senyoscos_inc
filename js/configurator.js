// Initialize EmailJS
   emailjs.init('HcGcz1RIocWPAWtSn'); // Replace with your EmailJS user ID

  const projectTypes = document.querySelectorAll('.project-type');
  const featuresSection = document.getElementById('features-section');
  const featuresContainer = featuresSection.querySelector('.feature-options');
  const timelineSelect = document.querySelector('select[name="timeline"]');
  const estimatedCostDisplay = document.querySelector('.estimated-cost h1');
  const quoteForm = document.getElementById('quote-form');

  let selectedProjectType = null;

  // Define base prices for each project type (GHS)
  const projectBasePrices = {
    'Website': 2000,
    'Web App': 5000,
    'Mobile App': 7000,
    'E-Commerce': 10000,
    'Enterprise': 20000
  };

  // Define random features for each project type (you can customize later)
  const projectFeatures = {
    'Website': [
      {name: 'Landing Page', price: 1000},
      {name: 'Responsive Design', price: 1500},
      {name: 'SEO Optimization', price: 1200}
    ],
    'Web App': [
      {name: 'User Authentication', price: 2000},
      {name: 'API Integration', price: 2500},
      {name: 'Admin Dashboard', price: 3000}
    ],
    'Mobile App': [
      {name: 'Push Notifications', price: 1500},
      {name: 'Offline Mode', price: 2000},
      {name: 'App Store Deployment', price: 2500}
    ],
    'E-Commerce': [
      {name: 'Shopping Cart', price: 2000},
      {name: 'Payment Gateway', price: 2500},
      {name: 'Inventory Management', price: 3000}
    ],
    'Enterprise': [
      {name: 'Multi-user Roles', price: 4000},
      {name: 'Cloud Integration', price: 5000},
      {name: 'Custom Analytics', price: 4500}
    ]
  };

  let currentFeatures = [];

  // Render features for a selected project type
  function renderFeatures(projectType) {
    currentFeatures = projectFeatures[projectType] || [];
    featuresContainer.innerHTML = ''; // clear previous features

    currentFeatures.forEach((feature, index) => {
      const div = document.createElement('div');
      div.classList.add('feature');
      div.innerHTML = `
        <input type="checkbox" id="feature-${index}" data-price="${feature.price}">
        <label for="feature-${index}">${feature.name}</label>
        <span>GHS ${feature.price}</span>
      `;
      featuresContainer.appendChild(div);

      // Add event listener for cost update
      div.querySelector('input').addEventListener('change', calculateCost);
    });

    calculateCost();
  }

  // Track selected project type
  projectTypes.forEach(type => {
    type.addEventListener('click', () => {
      // remove both marker classes from all
      projectTypes.forEach(t => {
        t.classList.remove('selected');
        t.classList.remove('active');
      });

      // mark clicked element as selected + active
      type.classList.add('selected');
      type.classList.add('active');

      selectedProjectType = type.querySelector('p').textContent;
      renderFeatures(selectedProjectType);
    });
  });

  // --- Added: select "Website" by default ---
  (function selectDefaultProject() {
    // find a project-type element whose inner <p> text equals "Website" (case-insensitive)
    const defaultEl = Array.from(projectTypes).find(t => {
      const p = t.querySelector('p');
      return p && p.textContent.trim().toLowerCase() === 'website';
    });

    if (defaultEl) {
      projectTypes.forEach(t => {
        t.classList.remove('selected');
        t.classList.remove('active');
      });
      defaultEl.classList.add('selected');
      defaultEl.classList.add('active');
      selectedProjectType = 'Website';
      renderFeatures(selectedProjectType); // also triggers cost calculation
    }
  })();

  // Calculate estimated cost
  function calculateCost() {
    if (!selectedProjectType) {
      estimatedCostDisplay.textContent = 'GHS 0.00';
      return;
    }

    let basePrice = projectBasePrices[selectedProjectType] || 0;

    // Features cost
    const selectedFeatures = Array.from(featuresContainer.querySelectorAll('input:checked'));
    const featuresTotal = selectedFeatures.reduce((sum, f) => sum + Number(f.dataset.price), 0);

    let total = basePrice + featuresTotal;

    // Timeline modifier
    const timelineValue = timelineSelect.value;
    if (timelineValue === 'rush') total *= 1.25;      // +25%
    if (timelineValue === 'flexible') total *= 0.9;   // -10%

    estimatedCostDisplay.textContent = `GHS ${total.toLocaleString('en-GH', {minimumFractionDigits:2})}`;
  }

  timelineSelect.addEventListener('change', calculateCost);

  // Handle form submission via EmailJS
  quoteForm.addEventListener('submit', (e) => {
  e.preventDefault();

  const formData = new FormData(quoteForm);
  const name = formData.get('name');
  const phone = formData.get('phone');
  const email = formData.get('email');
  const timeline = formData.get('timeline');

  const selectedFeaturesText = Array.from(featuresContainer.querySelectorAll('input:checked'))
    .map(f => f.closest('.feature').querySelector('label').textContent)
    .join(', ') || 'None';

  const templateParams = {
    name,
    phone,
    email,
    projectType: selectedProjectType || 'Not selected',
    features: selectedFeaturesText,
    timeline,
    estimatedCost: estimatedCostDisplay.textContent
  };

  // 1️⃣ Send email to Senyosco's Inc.
  emailjs.send('service_w528ysb', 'template_jo3vdxo', templateParams)
    .then(() => {
      console.log("Email sent to Senyosco's Inc.");
    }, error => {
      console.error("Error sending email to company:", error);
    });

  // 2️⃣ Send email to client (using the same template or a separate client template)
  // Replace 'template_client' with a different template ID if you want custom content for clients
  emailjs.send('service_w528ysb', 'template_client', {
    ...templateParams,
    to_email: email // use the client's email
  })
  .then(() => {
    alert('Quote submitted successfully! Emails sent to both you and the client.');
    // Reset form
    quoteForm.reset();
    selectedProjectType = null;
    projectTypes.forEach(t => {
      t.classList.remove('selected');
      t.classList.remove('active');
    });
    featuresContainer.innerHTML = '';
    estimatedCostDisplay.textContent = 'GHS 0.00';
  }, error => {
    alert('Oops! Something went wrong while sending email to the client.');
    console.error(error);
  });
});