// Home Dashboard Script

document.addEventListener('DOMContentLoaded', () => {
  // Add smooth scroll behavior
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        target.scrollIntoView({
          behavior: 'smooth'
        });
      }
    });
  });

  // Add click animations to action cards
  document.querySelectorAll('.action-card, .feature-card').forEach(card => {
    card.addEventListener('click', function(e) {
      if (this.classList.contains('action-card') && this.href) {
        // Allow navigation for action cards with links
        return;
      }
      // Prevent navigation for feature cards
      if (!this.href) {
        e.preventDefault();
      }
    });
  });

  // Simulate notification (optional)
  console.log('Home Dashboard loaded successfully');
});

// Function to navigate to manage services
function navigateToServices() {
  window.location.href = 'business-selection.html';
}
