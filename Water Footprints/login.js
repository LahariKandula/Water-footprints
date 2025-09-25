document.getElementById('loginForm').addEventListener('submit', function(e) {
  e.preventDefault(); // prevent page reload

  const username = this.username.value.trim();
  const password = this.password.value.trim();

  if (username === "" || password === "") {
    alert("⚠️ Please fill in all fields!");
    return;
  }

  if (password.length < 8) {
    alert("⚠️ Password must be at least 8 characters.");
    return;
  }

  // ✅ For now just show success (later you can connect backend / database)
  alert(`✅ Welcome, ${username}! You have logged in successfully.`);
  window.location.href = "index.html"; // redirect after login
});
