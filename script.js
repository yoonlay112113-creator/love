const noBtn = document.getElementById('no-btn');
const yesBtn = document.getElementById('yes-btn');
const questionCard = document.getElementById('question_card');
const successCard = document.getElementById('success_card');

// Function to move the "No" button randomly
function moveButton() {
    // Calculate available screen space (minus button size to avoid overflow)
    const padding = 50;
    const maxX = window.innerWidth - noBtn.offsetWidth - padding;
    const maxY = window.innerHeight - noBtn.offsetHeight - padding;

    // Generate random coordinates within safety boundaries
    const randomX = Math.max(padding, Math.floor(Math.random() * maxX));
    const randomY = Math.max(padding, Math.floor(Math.random() * maxY));

    // Override original absolute positioning constraints
    noBtn.style.position = 'fixed';
    noBtn.style.left = '${randomX}px'; // Uses backticks now!
    noBtn.style.top = '${randomY}px';  // Uses backticks now!
}

// Trigger movement on both desktop hover and mobile tap
noBtn.addEventListener('mouseover', moveButton);
noBtn.addEventListener('touchstart', (e) => {
    e.preventDefault(); // Prevents accidental click handling on mobile
    moveButton();
});

// Reveal success card when "Yes" is clicked
yesBtn.addEventListener('click', () => {
    questionCard.classList.add('hidden');
    successCard.classList.remove('hidden');
});