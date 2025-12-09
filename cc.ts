// Show/Hide Password
document.getElementById("togglePassword").onclick = function () {
    const passwordField = document.getElementById("password");
    if (passwordField.type === "password") {
        passwordField.type = "text";
        this.textContent = "Hide";
    } else {
        passwordField.type = "password";
        this.textContent = "Show";
    }
};

// Login Validation
document.getElementById("loginBtn").onclick = function () {
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value.trim();
    const errorMsg = document.getElementById("errorMessage");

    if (email === "" || password === "") {
        errorMsg.textContent = "Fields cannot be empty!";
        errorMsg.style.display = "block";
        return;
    }

    // Example credential check
    if (email === "user@example.com" && password === "password123") {
        alert("Login Successful!");
        errorMsg.style.display = "none";
    } else {
        errorMsg.textContent = "Invalid email or password!";
        errorMsg.style.display = "block";
    }
};
