// validate.js

document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("registrationForm");

  form.addEventListener("submit", (e) => {
    const fullName = document.getElementById("fullName").value.trim();
    const email = document.getElementById("email").value.trim();
    const dob = document.getElementById("dob").value;
    const gender = document.getElementById("gender").value;

    if (fullName.length < 3) {
      alert("Full name must be at least 3 characters.");
      e.preventDefault();
      return;
    }

    if (!email.includes("@")) {
      alert("Please enter a valid email address.");
      e.preventDefault();
      return;
    }

    if (!dob) {
      alert("Date of birth is required.");
      e.preventDefault();
      return;
    }

    if (gender === "") {
      alert("Please select your gender.");
      e.preventDefault();
      return;
    }

    // Form passes validation
  });
});
