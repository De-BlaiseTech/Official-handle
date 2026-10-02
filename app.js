// Data Models (Upgraded Pricing & Added Open Custom Service Input)
const projectTypes = [
  { id: 'school-portal', name: 'School Portal System', price: 250000, desc: 'Complete student management, result verification engines & Paystack setup' },
  { id: 'cbt-engine', name: 'School computer based application', price: 180000, desc: 'transition from paper based exam to a fully automated cbt exams' },
  { id: 'corporate-web', name: 'Corporate Web App / Business Website', price: 150000, desc: 'Multi-page responsive business showcase & service booking platform' },
  { id: 'custom-pwa', name: 'Progressive Web App (PWA)', price: 200000, desc: 'Installable high-performance mobile & desktop app experience' },
  { id: 'other-custom', name: 'Other Custom Service / Specific Request', price: 0, desc: 'Tailor-made software, API integrations, or specialized digital solutions' }
];

const featureAddons = [
  { id: 'domain-hosting', name: 'Domain (.com / .ng) + 1 Yr Cloud Hosting', price: 45000 },
  { id: 'paystack-gateway', name: 'Paystack Payment Gateway Integration', price: 35000 },
  { id: 'business-flyer', name: 'Custom Business Flyer Design (Print Ready)', price: 15000 },
  { id: 'promo-video', name: 'Promotional Motion Video Edit & Ad Intro', price: 40000 },
  { id: 'ssl-backup', name: 'Advanced SSL & Daily Automated Cloud Backups', price: 25000 }
];

let selectedProjectType = projectTypes[0];
let selectedFeatures = new Set();
let customServiceRequestText = '';

// Ensure initialization executes reliably
function initApp() {
  initMenuToggle();
  initThemeToggle();
  renderEstimator();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initApp);
} else {
  initApp();
}

// Navigation Dropdown Handler
function initMenuToggle() {
  const menuBtn = document.getElementById('menu-toggle-btn');
  const dropdownMenu = document.getElementById('dropdown-menu');
  const iconBars = document.getElementById('menu-icon-bars');
  const iconClose = document.getElementById('menu-icon-close');
  const menuLinks = document.querySelectorAll('.menu-link');

  if (!menuBtn || !dropdownMenu) return;

  function toggleMenu(e) {
    if (e) e.stopPropagation();
    const isHidden = dropdownMenu.classList.contains('hidden');
    
    if (isHidden) {
      dropdownMenu.classList.remove('hidden');
      if (iconBars) iconBars.classList.add('hidden');
      if (iconClose) iconClose.classList.remove('hidden');
      menuBtn.setAttribute('aria-expanded', 'true');
    } else {
      dropdownMenu.classList.add('hidden');
      if (iconBars) iconBars.classList.remove('hidden');
      if (iconClose) iconClose.classList.add('hidden');
      menuBtn.setAttribute('aria-expanded', 'false');
    }
  }

  menuBtn.onclick = toggleMenu;

  document.addEventListener('click', (e) => {
    if (!dropdownMenu.contains(e.target) && !menuBtn.contains(e.target)) {
      if (!dropdownMenu.classList.contains('hidden')) {
        toggleMenu();
      }
    }
  });

  menuLinks.forEach(link => {
    link.addEventListener('click', () => {
      if (!dropdownMenu.classList.contains('hidden')) {
        toggleMenu();
      }
    });
  });
}

// Theme Toggle Handler
function initThemeToggle() {
  const themeToggleBtn = document.getElementById('theme-toggle');
  const sunIcon = document.getElementById('theme-toggle-sun-icon');
  const moonIcon = document.getElementById('theme-toggle-moon-icon');

  if (!themeToggleBtn) return;

  // The brand site opens in light mode by default. If a visitor has already
  // selected a theme, keep that preference for future visits.
  const savedTheme = localStorage.getItem('de-blaise-theme');
  const isDark = savedTheme === 'dark';

  document.documentElement.classList.toggle('dark', isDark);

  const syncThemeUI = () => {
    const darkMode = document.documentElement.classList.contains('dark');

    if (sunIcon) sunIcon.classList.toggle('hidden', !darkMode);
    if (moonIcon) moonIcon.classList.toggle('hidden', darkMode);

    themeToggleBtn.setAttribute(
      'aria-label',
      darkMode ? 'Switch to light mode' : 'Switch to dark mode'
    );
    themeToggleBtn.setAttribute('title', darkMode ? 'Switch to light mode' : 'Switch to dark mode');

    const themeMeta = document.querySelector('meta[name="theme-color"]');
    if (themeMeta) themeMeta.setAttribute('content', darkMode ? '#0f172a' : '#ffffff');
  };

  syncThemeUI();

  themeToggleBtn.addEventListener('click', () => {
    const willUseDark = !document.documentElement.classList.contains('dark');
    document.documentElement.classList.toggle('dark', willUseDark);
    localStorage.setItem('de-blaise-theme', willUseDark ? 'dark' : 'light');
    syncThemeUI();
  });
}

// Interactive Estimator Renderer
function renderEstimator() {
  const projectGrid = document.getElementById('project-types-grid');
  const featureGrid = document.getElementById('features-grid');

  if (!projectGrid || !featureGrid) return;

  // Render Base Options
  projectGrid.innerHTML = projectTypes.map(type => {
    const isSelected = selectedProjectType.id === type.id;
    const priceDisplay = type.price > 0 ? `₦${type.price.toLocaleString()}` : 'Custom Price';
    
    return `
      <div 
        onclick="selectProjectType('${type.id}')" 
        class="cursor-pointer border p-5 rounded-2xl transition-all ${
          isSelected 
            ? 'border-blue-500 bg-blue-500/10' 
            : 'border-slate-800 bg-slate-950 hover:border-slate-700'
        }"
      >
        <div class="flex justify-between items-start mb-2">
          <h4 class="font-bold text-white text-sm">${type.name}</h4>
          <span class="text-xs text-blue-400 font-extrabold">${priceDisplay}</span>
        </div>
        <p class="text-xs text-slate-400 leading-relaxed">${type.desc}</p>
        
        ${isSelected && type.id === 'other-custom' ? `
          <div class="mt-4" onclick="event.stopPropagation()">
            <label class="block text-xs font-semibold text-slate-300 mb-1.5">Type your specific request or custom service:</label>
            <textarea 
              id="custom-request-input"
              rows="3"
              oninput="updateCustomRequestText(this.value)"
              placeholder="Describe your custom service or specific technical requirement here..."
              class="w-full bg-slate-900 border border-slate-700 rounded-xl p-3 text-xs text-white focus:outline-none focus:border-blue-500"
            >${customServiceRequestText}</textarea>
          </div>
        ` : ''}
      </div>
    `;
  }).join('');

  // Render Features Add-ons
  featureGrid.innerHTML = featureAddons.map(feature => {
    const isSelected = selectedFeatures.has(feature.id);
    return `
      <div 
        onclick="toggleFeature('${feature.id}')" 
        class="cursor-pointer border p-4 rounded-2xl transition-all flex items-center justify-between ${
          isSelected 
            ? 'border-emerald-500 bg-emerald-500/10' 
            : 'border-slate-800 bg-slate-950 hover:border-slate-700'
        }"
      >
        <div>
          <h4 class="font-bold text-white text-xs mb-1">${feature.name}</h4>
          <span class="text-xs text-slate-400 font-semibold">+₦${feature.price.toLocaleString()}</span>
        </div>
        <div class="w-5 h-5 rounded-md border flex items-center justify-center text-xs font-bold ${
          isSelected ? 'bg-emerald-500 border-emerald-500 text-white' : 'border-slate-700 text-transparent'
        }">
          ✓
        </div>
      </div>
    `;
  }).join('');

  updateSummary();
}

window.selectProjectType = function(typeId) {
  selectedProjectType = projectTypes.find(t => t.id === typeId);
  renderEstimator();
};

window.updateCustomRequestText = function(val) {
  customServiceRequestText = val;
};

window.toggleFeature = function(featureId) {
  if (selectedFeatures.has(featureId)) {
    selectedFeatures.delete(featureId);
  } else {
    selectedFeatures.add(featureId);
  }
  renderEstimator();
};

function updateSummary() {
  const summaryBase = document.getElementById('summary-base-type');
  const summaryCount = document.getElementById('summary-feature-count');
  const totalPriceEl = document.getElementById('total-price');

  let total = selectedProjectType.price;
  selectedFeatures.forEach(fId => {
    const feat = featureAddons.find(f => f.id === fId);
    if (feat) total += feat.price;
  });

  if (summaryBase) {
    if (selectedProjectType.id === 'other-custom' && customServiceRequestText.trim() !== '') {
      summaryBase.textContent = `Other: "${customServiceRequestText}"`;
    } else {
      summaryBase.textContent = selectedProjectType.name;
    }
  }

  if (summaryCount) summaryCount.textContent = `${selectedFeatures.size} Selected`;
  
  if (totalPriceEl) {
    if (selectedProjectType.id === 'other-custom') {
      totalPriceEl.textContent = selectedFeatures.size > 0 ? `₦${total.toLocaleString()} + Discussion` : 'Discussion / Custom Quote';
    } else {
      totalPriceEl.textContent = `₦${total.toLocaleString()}`;
    }
  }
}

// Generate Quote Details Data
function getQuoteDetails() {
  let featureListNames = [];
  selectedFeatures.forEach(fId => {
    const feat = featureAddons.find(f => f.id === fId);
    if (feat) featureListNames.push(feat.name);
  });

  let total = selectedProjectType.price;
  selectedFeatures.forEach(fId => {
    const feat = featureAddons.find(f => f.id === fId);
    if (feat) total += feat.price;
  });

  let baseNameDisplay = selectedProjectType.name;
  if (selectedProjectType.id === 'other-custom' && customServiceRequestText.trim() !== '') {
    baseNameDisplay = `Other Custom Service: ${customServiceRequestText.trim()}`;
  }

  return {
    baseName: baseNameDisplay,
    basePrice: selectedProjectType.price,
    isCustom: selectedProjectType.id === 'other-custom',
    features: featureListNames,
    totalPrice: total
  };
}

// Send via WhatsApp
window.sendToWhatsApp = function() {
  const details = getQuoteDetails();
  const priceText = details.isCustom ? (details.totalPrice > 0 ? `₦${details.totalPrice.toLocaleString()} (Add-ons) + Custom Discussion` : 'To be discussed') : `₦${details.totalPrice.toLocaleString()}`;

  const message = `Hello De-Blaise Technologies, I would like to order a project quote:
  
* Base Scope:* ${details.baseName}
* Add-ons / Hosting:* ${details.features.length > 0 ? details.features.join(', ') : 'None'}
* Estimated Total:* ${priceText}

Please get back to me on deployment timeline and next steps!`;

  const encodedMsg = encodeURIComponent(message);
  window.open(`https://wa.me/2349047042224?text=${encodedMsg}`, '_blank');
};

// Send via Email
window.sendViaEmail = function() {
  const details = getQuoteDetails();
  const priceText = details.isCustom ? (details.totalPrice > 0 ? `₦${details.totalPrice.toLocaleString()} (Add-ons) + Custom Discussion` : 'To be discussed') : `₦${details.totalPrice.toLocaleString()}`;

  const subject = encodeURIComponent(`Project Quote Request - ${selectedProjectType.name}`);
  const body = encodeURIComponent(`Hello De-Blaise Technologies,\n\nI would like to request a project quote with the following details:\n\n- Base Scope: ${details.baseName}\n- Add-ons / Hosting: ${details.features.length > 0 ? details.features.join(', ') : 'None'}\n- Estimated Total: ${priceText}\n\nPlease review and get back to me with the next steps.`);

  window.location.href = `mailto:deblaisetechnologies@gmail.com?subject=${subject}&body=${body}`;
};
