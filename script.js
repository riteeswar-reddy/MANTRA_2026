document.addEventListener("DOMContentLoaded", function () {
    // 1. Mobile Menu Toggle Feature
    const menuToggle = document.getElementById("mobile-menu");
    const navLinks = document.querySelector(".nav-links");

    if (menuToggle) {
        menuToggle.addEventListener("click", function () {
            navLinks.classList.toggle("active");
        });
    }

    // 2. Contact / Registration Form Validation
    const regForm = document.getElementById("registrationForm");
    
    if (regForm) {
        regForm.addEventListener("submit", function (e) {
            let isValid = true;
            
            const name = document.getElementById("fullName").value.trim();
            const email = document.getElementById("emailAddress").value.trim();
            const course = document.getElementById("courseSelect").value;
            
            // Name validation
            if (name === "") {
                document.getElementById("nameError").innerText = "Full Name is required.";
                document.getElementById("nameError").style.display = "block";
                isValid = false;
            } else {
                document.getElementById("nameError").style.display = "none";
            }
            
            // Email validation
            const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
            if (!email.match(emailPattern)) {
                document.getElementById("emailError").innerText = "Please enter a valid email address.";
                document.getElementById("emailError").style.display = "block";
                isValid = false;
            } else {
                document.getElementById("emailError").style.display = "none";
            }

            // Course selection validation
            if (course === "") {
                document.getElementById("courseError").innerText = "Please select a course.";
                document.getElementById("courseError").style.display = "block";
                isValid = false;
            } else {
                document.getElementById("courseError").style.display = "none";
            }
            
            // Prevent actual form delivery if invalid
            if (!isValid) {
                e.preventDefault();
            } else {
                alert("Registration Form Submitted Successfully!");
            }
        });
    }
});