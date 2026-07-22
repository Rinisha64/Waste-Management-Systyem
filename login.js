const loginForm = document.getElementById("loginForm");

loginForm.addEventListener("submit", function(e) {
    e.preventDefault();

    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value.trim();

    if (email === "admin@gmail.com" && password === "admin123") {
        window.location.href = "dashboard.html";
    } else {
        document.getElementById("message").innerHTML = "Invalid Email or Password";
    }
});
