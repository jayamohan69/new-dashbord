// Toggle between forms
function showSignIn() {
  document.getElementById("signin-form").classList.add("active");
  document.getElementById("otp-mobile-form").classList.remove("active");
  document.getElementById("otp-code-form").classList.remove("active");
}

function showOtpMobile() {
  document.getElementById("signin-form").classList.remove("active");
  document.getElementById("otp-mobile-form").classList.add("active");
  document.getElementById("otp-code-form").classList.remove("active");
}

function showOtpCode() {
  document.getElementById("signin-form").classList.remove("active");
  document.getElementById("otp-mobile-form").classList.remove("active");
  document.getElementById("otp-code-form").classList.add("active");
}

// Password/OTP reveal toggle
function togglePassword(id, elem) {
  const input = document.getElementById(id);
  if (input.type === "password" || input.type === "text") {
    input.type = input.type === "password" ? "text" : "password";
    elem.textContent = input.type === "password" ? "👁️" : "🙈";
  }
}

// Show dashboard on sign in
document.querySelectorAll("form").forEach((form) => {
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    document.getElementById("auth-interface").style.display = "none";
    document.getElementById("dashboard").classList.remove("hidden");
  });
});
