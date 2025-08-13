
function showMessage() {
  document.getElementById("welcomeMsg").textContent = "Thanks for visiting my website!";
}
document.getElementById("contactForm").addEventListener("submit", function(event) {
  event.preventDefault();

  
  document.getElementById("nameError").textContent = "";
  document.getElementById("emailError").textContent = "";
  document.getElementById("messageError").textContent = "";

  let isValid = true;

  let name = document.getElementById("name").value.trim();
  if (name === "") {
    document.getElementById("nameError").textContent = "Name is required";
    isValid = false;
  }

  
  let email = document.getElementById("email").value.trim();
  let emailPattern = /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/;
  if (email === "") {
    document.getElementById("emailError").textContent = "Email is required";
    isValid = false;
  } else if (!emailPattern.test(email)) {
    document.getElementById("emailError").textContent = "Enter a valid email";
    isValid = false;
  }

  
  let message = document.getElementById("message").value.trim();
  if (message === "") {
    document.getElementById("messageError").textContent = "Message is required";
    isValid = false;
  } else if (message.length < 10) {
    document.getElementById("messageError").textContent = "Message must be at least 10 characters";
    isValid = false;
  }

  if (isValid) {
    alert("Form submitted successfully!");
    document.getElementById("contactForm").reset();
  }
});
