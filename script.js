// MENU TOGGLE
const toggleBtn = document.querySelector('.menu-toggle');
const navbar = document.querySelector('.navbar');

toggleBtn.addEventListener('click', () => {
    navbar.classList.toggle('show');
});

// FORM SUBMISSION
const form = document.getElementById('contact-form');
const message = document.getElementById('message');

form.addEventListener('submit', (e) => {
    e.preventDefault(); 

    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const feedback = document.getElementById('feedback').value.trim();

    if (name === '' || email === '' || feedback === '') {
        message.style.color = 'red';
        message.textContent = 'Please fill out all fields.';
        return;
    }

    // Simulate successful submission
    message.style.color = 'green';
    message.textContent = `Thank you, ${name}! Your feedback has been received.`;

    // Clear form fields
    form.reset();
});
