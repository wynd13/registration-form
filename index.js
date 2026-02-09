document.getElementById('regForm').addEventListener('submit', function(e) {
  e.preventDefault();

  document.querySelectorAll('.error').forEach(function(el) {
    el.style.display = 'none';
  });

  const firstName = document.getElementById('firstName').value.trim();
  const lastName = document.getElementById('lastName').value.trim();
  const email = document.getElementById('email').value.trim();
  const dob = document.getElementById('dob').value;
  const password = document.getElementById('password').value.trim();
  const confirmPassword = document.getElementById('confirmPassword').value.trim();

  let isValid = true;

  if (!/^[a-zA-Z]+$/.test(firstName)) {
    document.getElementById('firstNameError').style.display = 'block';
    isValid = false;
  }

  if (!/^[a-zA-Z]+$/.test(lastName)) {
    document.getElementById('lastNameError').style.display = 'block';
    isValid = false;
  }

  if (!/^\S+@\S+\.\S+$/.test(email)) {
    document.getElementById('emailError').style.display = 'block';
    isValid = false;
  }

  if (!dob) {
    document.getElementById('dobError').style.display = 'block';
    isValid = false;
  }

  if (password.length < 6) {
    document.getElementById('passwordError').style.display = 'block';
    isValid = false;
  }

  if (password !== confirmPassword) {
    document.getElementById('confirmPasswordError').style.display = 'block';
    isValid = false;
  }

  if (isValid) {
    alert('Registration successful!');
    document.getElementById('regForm').reset();
  }
});

const togglePassword = document.getElementById("togglePassword");
const passwordInput = document.getElementById("password");
const toggleConfirmPassword = document.getElementById("toggleConfirmPassword");
const confirmPasswordInput = document.getElementById("confirmPassword");

togglePassword.onclick = () => {
  passwordInput.type = passwordInput.type === "password" ? "text" : "password";
  togglePassword.classList.toggle("fa-eye-slash");
};

toggleConfirmPassword.onclick = () => {
  confirmPasswordInput.type = confirmPasswordInput.type === "password" ? "text" : "password";
  toggleConfirmPassword.classList.toggle("fa-eye-slash");
};
