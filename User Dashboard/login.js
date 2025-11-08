const Email = document.querySelector(".E-mail input");
const password = document.querySelector(".password input");
const btnlog = document.querySelector(".button button");

btnlog.addEventListener("click", (e) => {
  e.preventDefault(); 

  const emailValue = Email.value.trim();
  const passwordValue = password.value.trim();

  
  const users = JSON.parse(localStorage.getItem("users")) || [];

 
  const user = users.find((u) => u.email === emailValue);

  if (!user) {
    alert("User not found!");
    return;
  }

  if (user.password == passwordValue) {
    alert("Login successful!");
    user.isActive = true;
    localStorage.setItem("users", JSON.stringify(users));
  

    localStorage.setItem("loggedInUser", JSON.stringify(user));
    setTimeout(() => {
        window.location.href = "dashboard.html";
    }, 100);
  }else{
    alert("Incorrect password!");
    return;
  }

  
});
