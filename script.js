// Wait for the DOM content to load fully
document.addEventListener('DOMContentLoaded', () => {
    
    // ==========================================
    // 1. MENU FILTER FUNCTIONALITY (From Page 2)
    // ==========================================
    const filterButtons = document.querySelectorAll('.filter-btn');
    const menuItems = document.querySelectorAll('.menu-item');

    if (filterButtons.length > 0 && menuItems.length > 0) {
        filterButtons.forEach(button => {
            button.addEventListener('click', () => {
                filterButtons.forEach(btn => btn.classList.remove('active'));
                button.classList.add('active');

                const filterValue = button.getAttribute('data-filter');

                menuItems.forEach(item => {
                    const itemCategory = item.getAttribute('data-category');
                    if (filterValue === 'all' || filterValue === itemCategory) {
                        item.style.display = 'block';
                    } else {
                        item.style.display = 'none';
                    }
                });
            });
        });
    }

    // ==========================================
    // 2. RESERVATION FORM VALIDATION (From Page 3)
    // ==========================================
    const bookingForm = document.getElementById('booking-form');
    const errorBox = document.getElementById('error-message');
    const successModal = document.getElementById('success-modal');
    const closeModalBtn = document.getElementById('close-modal-btn');

    if (bookingForm) {
        bookingForm.addEventListener('submit', (e) => {
            e.preventDefault(); // Stop form from page reload

            const fullName = document.getElementById('fullname').value.trim();
            const email = document.getElementById('email').value.trim();
            const date = document.getElementById('date').value;
            const guests = document.getElementById('guests').value;

            let errors = [];

            if (fullName === "") {
                errors.push("Please enter your Full Name.");
            }
            if (email === "") {
                errors.push("Please enter your Email Address.");
            } else if (!validateEmail(email)) {
                errors.push("Please enter a valid Email Address.");
            }
            if (date === "") {
                errors.push("Please select a Date for your reservation.");
            }
            if (guests === "") {
                errors.push("Please select the Number of Guests.");
            }

            if (errors.length > 0) {
                errorBox.innerHTML = errors.join("<br>");
                errorBox.style.display = "block"; 
                window.scrollTo({ top: errorBox.offsetTop - 50, behavior: 'smooth' });
            } else {
                errorBox.style.display = "none";
                successModal.classList.add('show');
                bookingForm.reset(); 
            }
        });
    }

    if (closeModalBtn) {
        closeModalBtn.addEventListener('click', () => {
            successModal.classList.remove('show');
        });
    }

    // ==========================================
    // 3. LIVE FEEDBACK / REVIEW FUNCTION (Page 5)
    // ==========================================
    const feedbackForm = document.getElementById('feedback-form');
    const reviewsList = document.getElementById('reviews-list');

    if (feedbackForm && reviewsList) {
        feedbackForm.addEventListener('submit', (e) => {
            e.preventDefault(); // Stop page reload

            const authorName = document.getElementById('review-name').value.trim();
            const ratingValue = document.getElementById('review-rating').value;
            const reviewMsg = document.getElementById('review-msg').value.trim();

            let starString = "";
            if (ratingValue === "5") starString = "★★★★★";
            else if (ratingValue === "4") starString = "★★★★☆";
            else starString = "★★★☆☆";

            const newCard = document.createElement('div');
            newCard.classList.add('review-card');

            newCard.innerHTML = `
                <div class="stars">${starString}</div>
                <p class="review-text">"${reviewMsg}"</p>
                <h4 class="review-author">- ${authorName}</h4>
            `;

            reviewsList.insertBefore(newCard, reviewsList.firstChild);
            feedbackForm.reset();
        });
    }

    // Helper Function for Email Validation
    function validateEmail(email) {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(email);
    }

});