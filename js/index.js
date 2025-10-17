function signUp() {
  var signupName = document.getElementById("signupName");
  var signupEmail = document.getElementById("signupEmail");
  var signupPassword = document.getElementById("signupPassword");
  var exist = document.getElementById("exist");
  var users = JSON.parse(localStorage.getItem("users")) || [];

  if (signupName.value == "" || signupEmail.value == "" || signupPassword.value == "") {
    exist.innerHTML = "All inputs are required";
    exist.style.color = "#d63544";
    return;
  }

  var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(signupEmail.value)) {
    exist.innerHTML = "Please enter a valid email";
    exist.style.color = "#d63544";
    return;
  }

  for (var i = 0; i < users.length; i++) {
    if (users[i].email.toLowerCase() === signupEmail.value.toLowerCase()) {
      exist.innerHTML = "Email already exists";
      exist.style.color = "#d63544";
      return;
    }
  }

  var newUser = {
    name: signupName.value.trim(),
    email: signupEmail.value.trim(),
    password: signupPassword.value.trim(),
  };

  users.push(newUser);
  localStorage.setItem("users", JSON.stringify(users));

  exist.innerHTML = "Success";
  exist.style.color = "#28a345";

 
}

function login() {
  var email = document.getElementById("signinEmail");
  var password = document.getElementById("signinPassword");
  var incorrect = document.getElementById("incorrect");
  var users = JSON.parse(localStorage.getItem("users")) || [];

  if (email.value == "" || password.value == "") {
    incorrect.innerHTML = "All fields are required";
    incorrect.style.color = "#d63544";
    return;
  }

  var found = null;

  for (var i = 0; i < users.length; i++) {
    if (
      users[i].email.toLowerCase() === email.value.toLowerCase() &&
      users[i].password === password.value
    ) {
      found = users[i];
      break;
    }
  }

  if (found == null) {
    incorrect.innerHTML = "Incorrect email or password";
    incorrect.style.color = "#d63544";
    return;
  }

  localStorage.setItem("currentUser", JSON.stringify(found));
  window.location.href = "./home.html";
}

if (window.location.pathname.indexOf("home.html") !== -1) {
  var currentUser = JSON.parse(localStorage.getItem("currentUser"));
  var username = document.getElementById("username");
  var logoutBtn = document.getElementById("logoutBtn");

  if (currentUser == null) {
    window.location.href = "./index.html";
  } else {
    username.innerHTML = "Welcome " + currentUser.name;
  }

  logoutBtn.onclick = function () {
    localStorage.removeItem("currentUser");
    window.location.href = "./index.html";
  };
}
