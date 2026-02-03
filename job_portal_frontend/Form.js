const API_URL = "http://localhost:3000/api";


function toggleForm() {
    document.getElementById("loginForm").classList.toggle("hidden");
    document.getElementById("registerForm").classList.toggle("hidden");
}


function togglePassword(inputId, iconId) {
    const input = document.getElementById(inputId);
    if (!input) return;

    input.type = input.type === "password" ? "text" : "password";

    if (iconId) {
        const icon = document.getElementById(iconId);
        icon.classList.toggle("fa-eye");
        icon.classList.toggle("fa-eye-slash");
    }
}


function registerUser() {
    const name = document.getElementById("regName").value.trim();
    const email = document.getElementById("regEmail").value.trim();
    const password = document.getElementById("regPass").value;
    const phone = document.getElementById("regPhone").value.trim();

    if (!name || !email || !password || !phone) {
        alert("All fields are required");
        return;
    }

    fetch(`${API_URL}/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password, phone })
    })
    .then(res => res.json())
    .then(data => {
        alert(data.message);
        toggleForm(); 
    })
    .catch(() => alert("Server error"));
}


function loginUser() {
    const email = document.getElementById("loginEmail").value.trim();
    const password = document.getElementById("loginPass").value;

    if (!email || !password) {
        alert("Email and password required");
        return;
    }

    fetch(`${API_URL}/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password })
    })
    .then(res => res.json())
    .then(data => {
        if (data.token) {
            localStorage.setItem("token", data.token);
            window.location.href = "home.html"; 
        } else {
            alert(data.message);
        }
    })
    .catch(() => alert("Invalid login"));
}

function validateRegister() {
    alert("Register button clicked!");
}