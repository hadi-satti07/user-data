// signup.js
const form = document.getElementById("signupForm");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const passInput = document.getElementById("password");

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const name = nameInput.value.trim();
  const email = emailInput.value.trim();
  const password = passInput.value.trim();

  if (!name || !email || !password) {
    alert("Please fill all fields");
    return;
  }

  let users = JSON.parse(localStorage.getItem("users")) || [];

  const exist = users.some((u) => u.email === email);
  if (exist) {
    alert("Email already exists!");
    return;
  }

  users.push({ 
    name, 
    email, 
    password, 
    signupDate: new Date().toISOString(), 
    isActive: false
    

});
  localStorage.setItem("users", JSON.stringify(users));

  alert("Signup successful!");
  setTimeout(()=>{
    window.location.href = 'index.html'
  },100)
});
