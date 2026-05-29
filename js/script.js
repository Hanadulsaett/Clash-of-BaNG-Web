document.addEventListener("DOMContentLoaded", function() {
    const registerForm = document.getElementById("registerForm");

    if (registerForm) {
        registerForm.addEventListener("submit", function(event) {
            event.preventDefault(); 
            let isValid = true;

            const name = document.getElementById("name").value;
            const email = document.getElementById("email").value;
            const age = document.getElementById("age").value;
            const gender = document.querySelector('input[name="gender"]:checked');
            const reason = document.getElementById("reason").value;
            const errorMsg = document.getElementById("error-msg");

            errorMsg.style.display = "none";
            errorMsg.innerHTML = "";

            if (name.trim() === "") {
                errorMsg.innerHTML += "Warrior Name cannot be empty.<br>";
                isValid = false;
            }

            if (!email.includes("@") || !email.includes(".")) {
                errorMsg.innerHTML += "Please enter a valid email address.<br>";
                isValid = false;
            }

            if (age === "" || parseInt(age) < 10) {
                errorMsg.innerHTML += "Age must be at least 10 years old.<br>";
                isValid = false;
            }

            if (!gender) {
                errorMsg.innerHTML += "Please select a gender.<br>";
                isValid = false;
            }

            if (reason.length < 20) {
                errorMsg.innerHTML += "Reason to join must be at least 20 characters.<br>";
                isValid = false;
            }

            if (isValid) {
                alert("Registration Successful! Welcome to Clash of BaNG!");
                registerForm.reset();
            } else {
                errorMsg.style.display = "block";
            }
        });
    }

    const carousel = document.getElementById("carousel");
    const prevBtn = document.getElementById("prevBtn");
    const nextBtn = document.getElementById("nextBtn");

    if (carousel && prevBtn && nextBtn) {
        nextBtn.addEventListener("click", function() {
            const cardWidth = carousel.querySelector('.update-card').offsetWidth;
            carousel.scrollBy({ left: cardWidth + 25, behavior: 'smooth' });
        });

        prevBtn.addEventListener("click", function() {
            const cardWidth = carousel.querySelector('.update-card').offsetWidth;
            carousel.scrollBy({ left: -(cardWidth + 25), behavior: 'smooth' });
        });
    }
});