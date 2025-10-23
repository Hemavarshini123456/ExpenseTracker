// Signup button
document.getElementById("signupBtn").addEventListener("click", function() {
  const username = document.getElementById("username").value.trim();
  const password = document.getElementById("password").value.trim();

  if (username === "" || password === "") {
    alert("Please enter username and password!");
    return;
  }

  // Save credentials
  localStorage.setItem("username", username);
  localStorage.setItem("password", password);

  alert("Signup successful! Now login.");
});

// Login button
document.getElementById("loginBtn").addEventListener("click", function() {
  const username = document.getElementById("username").value.trim();
  const password = document.getElementById("password").value.trim();

  const savedUsername = localStorage.getItem("username");
  const savedPassword = localStorage.getItem("password");

  if (username === savedUsername && password === savedPassword) {
    window.location.href = "dashboard.html";
  } else {
    alert("Invalid username or password!");
  }
});
