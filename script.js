// Signup

let signupForm = document.getElementById("signupForm");

if(signupForm){

signupForm.addEventListener("submit",function(e){

e.preventDefault();

let name = document.getElementById("name").value;
let email = document.getElementById("email").value;
let password = document.getElementById("password").value;
let confirm = document.getElementById("confirm").value;

if(name.length < 3){
document.getElementById("nameError").innerText="Name must be 3 characters";
return;
}

if(password.length < 6){
document.getElementById("passError").innerText="Password must be 6 characters";
return;
}

if(password !== confirm){
document.getElementById("confirmError").innerText="Passwords do not match";
return;
}

let user={
name:name,
email:email,
password:password
};

localStorage.setItem("user",JSON.stringify(user));

alert("Signup Successful");

window.location.href="login.html";

});

}


// Login

let loginForm = document.getElementById("loginForm");

if(loginForm){

loginForm.addEventListener("submit",function(e){

e.preventDefault();

let email=document.getElementById("loginEmail").value;
let password=document.getElementById("loginPassword").value;

let storedUser = JSON.parse(localStorage.getItem("user"));

if(storedUser && storedUser.email===email && storedUser.password===password){
document.getElementById("message").innerText="Login Successful";
}
else{
document.getElementById("message").innerText="Invalid Email or Password";
}

});

}