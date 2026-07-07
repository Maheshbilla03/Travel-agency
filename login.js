const loginForm = document.getElementById("loginForm");
const signupForm = document.getElementById("signupForm");

document.getElementById("showSignup").addEventListener("click", function(e){
    e.preventDefault();
    loginForm.classList.remove("active");
    signupForm.classList.add("active");
});

document.getElementById("showLogin").addEventListener("click", function(e){
    e.preventDefault();
    signupForm.classList.remove("active");
    loginForm.classList.add("active");
});

// SIGNUP
const signupBtn = document.querySelector("#signupForm .btn");

signupBtn.addEventListener("click", function(e){
    e.preventDefault();

    const name = signupForm.querySelector('input[type="text"]').value;
    const email = signupForm.querySelector('input[type="email"]').value;

    localStorage.setItem("userName", name);
    localStorage.setItem("userEmail", email);

    alert("Account Created Successfully!");

    signupForm.classList.remove("active");
    loginForm.classList.add("active");
});

// LOGIN
const loginBtn = document.querySelector("#loginForm .btn");

loginBtn.addEventListener("click", function(e){
    e.preventDefault();

    const loginEmail = loginForm.querySelector('input[type="email"]').value;

    const savedEmail = localStorage.getItem("userEmail");

    if(loginEmail === savedEmail){
        alert("Login Successful!");
        window.location.href = "dashboard.html";
    }else{
        alert("Email not found. Please Sign Up first.");
    }
});