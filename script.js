const form = document.getElementById("contactForm");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const messageInput = document.getElementById("message");

const nameError = document.getElementById("nameError");
const emailError = document.getElementById("emailError");
const messageError = document.getElementById("messageError");
const successMessage = document.getElementById("successMessage");

// Validation functions
function validateName() {
  const nameRegex = /^[A-Za-z\s]+$/;
  if (nameInput.value.trim() === "" || !nameRegex.test(nameInput.value.trim())) {
    nameError.style.display = "block";
    nameInput.classList.add("invalid");
    return false;
  } else {
    nameError.style.display = "none";
    nameInput.classList.remove("invalid");
    return true;
  }
}

function validateEmail() {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(emailInput.value.trim())) {
    emailError.style.display = "block";
    emailInput.classList.add("invalid");
    return false;
  } else {
    emailError.style.display = "none";
    emailInput.classList.remove("invalid");
    return true;
  }
}

function validateMessage() {
  if (messageInput.value.trim().length < 10) {
    messageError.style.display = "block";
    messageInput.classList.add("invalid");
    return false;
  } else {
    messageError.style.display = "none";
    messageInput.classList.remove("invalid");
    return true;
  }
}

// Real-time validation
nameInput.addEventListener("input", validateName);
emailInput.addEventListener("input", validateEmail);
messageInput.addEventListener("input", validateMessage);

// Final check on submit
form.addEventListener("submit", function(e) {
  e.preventDefault(); // prevent page refresh

  const isNameValid = validateName();
  const isEmailValid = validateEmail();
  const isMessageValid = validateMessage();

  if (isNameValid && isEmailValid && isMessageValid) {
    successMessage.classList.add("show"); // fade in
    form.reset(); // clear form

    // Hide message after 3 seconds
    setTimeout(() => {
      successMessage.classList.remove("show");
    }, 3000);
  } else {
    successMessage.classList.remove("show"); // hide if invalid
  }
});
