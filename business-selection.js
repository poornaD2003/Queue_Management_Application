// Business types with their data
const businesses = [
  {
    id: 'supermarket',
    name: 'Supermarket',
    icon: '🛒',
    description: 'Retail & Grocery Store'
  },
  {
    id: 'police',
    name: 'Police Station',
    icon: '👮',
    description: 'Law Enforcement'
  },
  {
    id: 'hospital',
    name: 'Hospital',
    icon: '🏥',
    description: 'Healthcare Facility'
  },
  {
    id: 'bank',
    name: 'Bank',
    icon: '🏦',
    description: 'Financial Institution'
  },
  {
    id: 'other',
    name: 'Other',
    icon: '🏢',
    description: 'Other Business Type'
  }
];

// Services for each business type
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

let selectedBusiness = null;

// Initialize the page
document.addEventListener('DOMContentLoaded', () => {
  renderBusinessCards();
});

// Render business selection cards
function renderBusinessCards() {
  const container = document.getElementById('businessGrid');
  container.innerHTML = '';

  businesses.forEach(business => {
    const card = document.createElement('div');
    card.className = 'business-card';
    card.dataset.businessId = business.id;

    card.innerHTML = `
      <span class="business-icon">${business.icon}</span>
      <div class="business-name">${business.name}</div>
      <div class="business-description">${business.description}</div>
      <div class="checkmark">✓</div>
    `;

    card.addEventListener('click', () => selectBusiness(business.id, card));
    container.appendChild(card);
  });
}

// Handle business selection
function selectBusiness(businessId, cardElement) {
  // Remove previous selection
  document.querySelectorAll('.business-card').forEach(card => {
    card.classList.remove('selected');
  });

  // Add selection to clicked card
  cardElement.classList.add('selected');
  selectedBusiness = businessId;

  // Show loading spinner and redirect after a brief delay
  setTimeout(() => {
    navigateToDashboard();
  }, 500);
}

// Navigate to services dashboard with selected business
function navigateToDashboard() {
  const spinner = document.getElementById('loadingSpinner');
  spinner.classList.add('active');

  // Store the selected business in session storage
  sessionStorage.setItem('selectedBusiness', selectedBusiness);
  sessionStorage.setItem('businessServices', JSON.stringify(businessServices[selectedBusiness]));

  // Redirect to services dashboard
  setTimeout(() => {
    window.location.href = 'services-dashboard.html';
  }, 800);
}
