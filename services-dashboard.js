// Services data - will be loaded based on business type
let servicesData = [];
let selectedServices = [];
let currentBusiness = null;

// Initialize the dashboard
document.addEventListener('DOMContentLoaded', () => {
  loadBusinessServices();
  renderAvailableServices();
  setupEventListeners();
});

// Load services based on selected business type
function loadBusinessServices() {
  currentBusiness = sessionStorage.getItem('selectedBusiness') || 'supermarket';
  const servicesJSON = sessionStorage.getItem('businessServices');

  if (servicesJSON) {
    servicesData = JSON.parse(servicesJSON);
  } else {
    // Fallback to default services if not in session
    servicesData = getDefaultServices(currentBusiness);
  }

  // Update header with business type
  updateHeaderWithBusiness();
}

// Get default services for a business type
function getDefaultServices(businessType) {
  const businessServices = {
    supermarket: [
      { id: 1, name: 'Checkout Queue', icon: '💳' },
      { id: 2, name: 'Customer Service', icon: '🎧' },
      { id: 3, name: 'Returns & Refunds', icon: '↩️' },
      { id: 4, name: 'Pharmacy', icon: '💊' },
      { id: 5, name: 'Information Desk', icon: '📍' },
      { id: 6, name: 'Self-Checkout', icon: '📱' }
    ],
    police: [
      { id: 1, name: 'Complaint Registration', icon: '📝' },
      { id: 2, name: 'FIR Lodging', icon: '📋' },
      { id: 3, name: 'Lost & Found', icon: '🔍' },
      { id: 4, name: 'Document Verification', icon: '✓' },
      { id: 5, name: 'Traffic Challan', icon: '🚗' },
      { id: 6, name: 'General Enquiries', icon: '❓' }
    ],
    hospital: [
      { id: 1, name: 'Out-Patient Dept', icon: '👨‍⚕️' },
      { id: 2, name: 'Emergency', icon: '🚑' },
      { id: 3, name: 'Registration', icon: '📋' },
      { id: 4, name: 'Lab Tests', icon: '🧪' },
      { id: 5, name: 'Pharmacy', icon: '💊' },
      { id: 6, name: 'Radiology', icon: '🔬' }
    ],
    bank: [
      { id: 1, name: 'Account Opening', icon: '🆕' },
      { id: 2, name: 'Withdrawal', icon: '💰' },
      { id: 3, name: 'Deposit', icon: '💵' },
      { id: 4, name: 'Loan Enquiry', icon: '📊' },
      { id: 5, name: 'Customer Support', icon: '🎧' },
      { id: 6, name: 'Safe Deposit', icon: '🔐' }
    ],
    other: [
      { id: 1, name: 'General Service 1', icon: '⭐' },
      { id: 2, name: 'General Service 2', icon: '⭐' },
      { id: 3, name: 'General Service 3', icon: '⭐' },
      { id: 4, name: 'General Service 4', icon: '⭐' },
      { id: 5, name: 'General Service 5', icon: '⭐' },
      { id: 6, name: 'General Service 6', icon: '⭐' }
    ]
  };

  return businessServices[businessType] || businessServices.other;
}

// Update header with business type
function updateHeaderWithBusiness() {
  const businessNames = {
    supermarket: '🛒 Supermarket',
    police: '👮 Police Station',
    hospital: '🏥 Hospital',
    bank: '🏦 Bank',
    other: '🏢 Other Business'
  };

  const headerContent = document.querySelector('.header-content');
  if (headerContent) {
    const p = headerContent.querySelector('p');
    if (p) {
      p.textContent = `Managing services for ${businessNames[currentBusiness] || 'Your Business'}`;
    }
  }
}


// Render available services
function renderAvailableServices() {
  const container = document.getElementById('availableServices');
  container.innerHTML = '';

  servicesData.forEach(service => {
    const isSelected = selectedServices.some(s => s.id === service.id);
    const card = document.createElement('div');
    card.className = `service-card ${isSelected ? 'added' : ''}`;
    card.dataset.serviceId = service.id;

    card.innerHTML = `
      <div class="service-icon">${service.icon}</div>
      <div class="service-name">${service.name}</div>
      <button class="add-btn" onclick="toggleService(${service.id}, '${service.name}', '${service.icon}')">
        ${isSelected ? '✓ Added' : '+ Add'}
      </button>
    `;

    container.appendChild(card);
  });
}

// Toggle service selection
function toggleService(id, name, icon) {
  const existingService = selectedServices.find(s => s.id === id);

  if (existingService) {
    selectedServices = selectedServices.filter(s => s.id !== id);
  } else {
    selectedServices.push({ id, name, icon });
  }

  renderAvailableServices();
  renderSelectedServices();
  updateBadges();
}

// Render selected services
function renderSelectedServices() {
  const container = document.getElementById('selectedServices');

  if (selectedServices.length === 0) {
    container.innerHTML = `
      <div class="empty-state">
        <p>No services selected yet</p>
        <span>Add services from the available list</span>
      </div>
    `;
    return;
  }

  container.innerHTML = '';
  selectedServices.forEach(service => {
    const item = document.createElement('div');
    item.className = 'selected-item';
    item.innerHTML = `
      <div class="selected-item-name">${service.icon} ${service.name}</div>
      <button class="remove-btn" onclick="removeService(${service.id})">Remove</button>
    `;
    container.appendChild(item);
  });
}

// Remove service from selected
function removeService(id) {
  selectedServices = selectedServices.filter(s => s.id !== id);
  renderAvailableServices();
  renderSelectedServices();
  updateBadges();
}

// Update badge counts
function updateBadges() {
  document.getElementById('availableCount').textContent = servicesData.length - selectedServices.length;
  document.getElementById('selectedCount').textContent = selectedServices.length;
}

// Setup event listeners
function setupEventListeners() {
  // Clear all button
  document.getElementById('clearAllBtn').addEventListener('click', () => {
    if (selectedServices.length > 0) {
      if (confirm('Are you sure you want to clear all selected services?')) {
        selectedServices = [];
        renderAvailableServices();
        renderSelectedServices();
        updateBadges();
      }
    }
  });

  // Confirm button
  document.getElementById('confirmBtn').addEventListener('click', () => {
    if (selectedServices.length === 0) {
      alert('Please select at least one service');
      return;
    }

    const servicesList = selectedServices.map(s => s.name).join(', ');
    alert(`Services confirmed!\n\nSelected: ${servicesList}`);
    console.log('Selected Services:', selectedServices);
  });
}

// Initialize badges
updateBadges();
