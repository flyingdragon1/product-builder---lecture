const numbersContainer = document.querySelector('.numbers-container');
const generateBtn = document.getElementById('generate-btn');
const themeToggle = document.getElementById('theme-toggle');

// Lotto Number Generation
generateBtn.addEventListener('click', () => {
  const numbers = new Set();
  while (numbers.size < 6) {
    const randomNumber = Math.floor(Math.random() * 45) + 1;
    numbers.add(randomNumber);
  }

  const numberElements = numbersContainer.querySelectorAll('.number');
  const sortedNumbers = Array.from(numbers).sort((a, b) => a - b);

  numberElements.forEach((element, index) => {
    element.textContent = sortedNumbers[index];
  });
});

// Theme Toggling logic
themeToggle.addEventListener('click', () => {
  const currentTheme = document.documentElement.getAttribute('data-theme');
  const targetTheme = currentTheme === 'dark' ? 'light' : 'dark';
  
  document.documentElement.setAttribute('data-theme', targetTheme);
  themeToggle.textContent = targetTheme === 'dark' ? 'Light Mode' : 'Dark Mode';
  
  localStorage.setItem('theme', targetTheme);
});

// Persistence of current theme
const savedTheme = localStorage.getItem('theme');
if (savedTheme) {
  document.documentElement.setAttribute('data-theme', savedTheme);
  themeToggle.textContent = savedTheme === 'dark' ? 'Light Mode' : 'Dark Mode';
}
