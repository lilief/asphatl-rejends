function myFunction() {
    var x = document.getElementById("myTopnav");
    if (x.className === "topnav") {
        x.className += " responsive";
    } else {
        x.className = "topnav";
    }
}

// Carousel script
let slideIndex = 0;
const slides = document.querySelectorAll('.carousel-slide img');
const totalSlides = slides.length;

function showSlides() {
    for (let i = 0; i < totalSlides; i++) {
        slides[i].style.display = 'none';
    }
    slideIndex++;
    if (slideIndex > totalSlides) { slideIndex = 1 }
    slides[slideIndex - 1].style.display = 'block';
    setTimeout(showSlides, 8000); 
}

function moveSlide(n) {
    slideIndex += n;
    if (slideIndex > totalSlides) { slideIndex = 1 }
    if (slideIndex < 1) { slideIndex = totalSlides }
    showSlides(slideIndex - 1);
}

// Initialize carousel
document.addEventListener('DOMContentLoaded', function() {
    showSlides(slideIndex = 0);
});

function validateForm() {
    let fullName = document.forms["myForm"]["fname"].value;
    let email = document.forms["myForm"]["email"].value;
    let dob = document.forms["myForm"]["dob"].value;
    let gender = document.forms["myForm"]["gender"].value;
    let terms = document.forms["myForm"]["terms"].checked;

    document.getElementById('fnameError').textContent = '';
    document.getElementById('emailError').textContent = '';
    document.getElementById('dobError').textContent = '';
    document.getElementById('genderError').textContent = '';
    document.getElementById('termsError').textContent = '';
    document.getElementById('result').textContent = '';

    let isValid = true;

    if (fullName === '' || fullName.length < 3) {
        document.getElementById('fnameError').textContent = 'Min 3 characters';
        isValid = false;
    }

    if (email === '' || email.indexOf('@') === -1 || email.indexOf('.') === -1) {
        document.getElementById('emailError').textContent = 'Must include @ and .';
        isValid = false;
    }

    if (dob === '') {
        document.getElementById('dobError').textContent = 'Input Date';
        isValid = false;
    }

    if (gender === '') {
        document.getElementById('genderError').textContent = 'Select Gender';
        isValid = false;
    }

    if (!terms) {
        document.getElementById('termsError').textContent = 'Check';
        isValid = false;
    }

    if (isValid) {
        document.getElementById('result').textContent = 'Form Submitted successfully!';
        alert("Successfully submitted Form");
        return true; 
    } else {
        return false; 
    }
}
