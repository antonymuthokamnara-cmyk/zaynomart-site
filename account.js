const container = document.getElementById("account-container");

// Check login status
const user = JSON.parse(localStorage.getItem("zaynomart-user"));

if (user) {
  showProfile(user);
} else {
  showLoginForm();
}

function showLoginForm() {
  container.innerHTML = `
    <h2>Login to Your Account</h2>
    <input type="text" id="username" placeholder="Enter your name" />
    <input type="email" id="email" placeholder="Enter your email" />
    <button onclick="login()">Login</button>
    <p>Don't have an account? <a href="#">Register here</a></p>
  `;
}

function showProfile(user) {
  container.innerHTML = `
    <h2>Welcome, ${user.name}</h2>
    <p>Email: ${user.email}</p>
    <button class="logout-btn" onclick="logout()">Logout</button>
  `;
}

function login() {
  const name = document.getElementById("username").value.trim();
  const email = document.getElementById("email").value.trim();

  if (name === "" || email === "") {
    alert("Please enter both name and email.");
    return;
  }

  const user = { name, email };
  localStorage.setItem("zaynomart-user", JSON.stringify(user));
  showProfile(user);
}

function logout() {
  localStorage.removeItem("zaynomart-user");
  showLoginForm();
}
