// Smooth Scroll for Navigation Links
document.querySelectorAll('nav a').forEach(link => {
  link.addEventListener('click', function(e) {
    e.preventDefault();
    const targetId = this.getAttribute('href');
    document.querySelector(targetId).scrollIntoView({
      behavior: 'smooth'
    });
  });
});

// Optional: Dark Mode Toggle (Cheesy Button)
const toggleBtn = document.createElement('button');
toggleBtn.textContent = '🧀 Toggle Cheese Mode';
toggleBtn.style.position = 'fixed';
toggleBtn.style.bottom = '20px';
toggleBtn.style.right = '20px';
toggleBtn.style.padding = '10px';
toggleBtn.style.backgroundColor = '#ff6f61';
toggleBtn.style.color = 'white';
toggleBtn.style.border = 'none';
toggleBtn.style.borderRadius = '5px';
toggleBtn.style.cursor = 'pointer';
document.body.appendChild(toggleBtn);

let cheeseMode = false;
toggleBtn.addEventListener('click', () => {
  cheeseMode = !cheeseMode;
  document.body.style.background = cheeseMode
    ? 'linear-gradient(135deg, #f6d365 0%, #fda085 100%)'
    : 'linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%)';
});