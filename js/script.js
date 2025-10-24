// Welcome message with user name
function updateWelcomeMessage() {
  const userNameSpan = document.getElementById('userName');
  if (!userNameSpan) return;
  if (sessionStorage.getItem('welcomeShown')) return;

  const name = prompt('Please enter your name:');
  if (name && name.trim() !== '') {
    userNameSpan.textContent = name;
  }
  sessionStorage.setItem('welcomeShown', '1');
}
// Update current time in output box
function updateCurrentTime() {
  const currentTimeSpan = document.getElementById('currentTime');
  const now = new Date();
  const formattedTime = `${now.getDate()}/${now.getMonth() + 1}/${now.getFullYear()} ${now.getHours()}:${String(now.getMinutes()).padStart(2, '0')}:${String(now.getSeconds()).padStart(2, '0')} `;
  currentTimeSpan.textContent = formattedTime;
}

// Form submission handler
function handleFormSubmit(event) {
  event.preventDefault();

  const name = document.getElementById('name').value;
  const Email = document.getElementById('Email').value;
  const gender = document.querySelector('input[name="gender"]:checked').value;
 const message = document.getElementById('messageInput').value;
  
  // Update output box
  document.getElementById('outputName').textContent = name;
  document.getElementById('outputEmail').textContent = Email;
  document.getElementById('outputGender').textContent = gender;
  document.getElementById('outputMessage').textContent = message;

  // Update time
  updateCurrentTime();
}

// Smooth scrolling for navigation links
function setupSmoothScrolling() {
  document.querySelectorAll('nav a').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      e.preventDefault();
      const targetId = this.getAttribute('href');
      const targetSection = document.querySelector(targetId);
      if (targetSection) {
        targetSection.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    });
  });
}

// Initialize
document.addEventListener('DOMContentLoaded', function() {
  // Show welcome prompt on page load
  updateWelcomeMessage();

  // Setup form submission
  const form = document.getElementById('messageForm');
  form.addEventListener('submit', handleFormSubmit);

  // Setup smooth scrolling
  setupSmoothScrolling();

  // Initialize output time
  updateCurrentTime();

  // Update time every second
  setInterval(updateCurrentTime, 1000);
});
