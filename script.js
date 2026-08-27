// Very Basic Portfolio Scripts

document.addEventListener("DOMContentLoaded", () => {
  const contactForm = document.getElementById("portfolio-contact-form");
  const toastAlert = document.getElementById("form-toast-alert");

  if (contactForm && toastAlert) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();

      const nameVal = document.getElementById("form-name").value.trim();
      const emailVal = document.getElementById("form-email").value.trim();
      const messageVal = document.getElementById("form-message").value.trim();

      // Basic input verification
      if (!nameVal || !emailVal || !messageVal) {
        showToast("Please fill in all inputs.", true);
        return;
      }

      // Basic email verification
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(emailVal)) {
        showToast("Please enter a valid email address.", true);
        return;
      }

      // Successful simulation
      showToast("Thank you! Your message was sent successfully.");
      contactForm.reset();
    });
  }

  function showToast(message, isError = false) {
    if (!toastAlert) return;

    toastAlert.textContent = message;
    
    if (isError) {
      toastAlert.classList.add("error");
    } else {
      toastAlert.classList.remove("error");
    }

    toastAlert.style.display = "block";

    setTimeout(() => {
      toastAlert.style.display = "none";
    }, 3000);
  }
});
