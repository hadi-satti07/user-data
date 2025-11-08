const users = JSON.parse(localStorage.getItem("users")) || [];
const usertable = document.querySelector('#userTable')

users.forEach(user => {
    const tr = document.createElement("tr"); // <tr> element bnao
  tr.innerHTML = `<td>${user.name}</td><td>${user.email}</td>`; // andar td inject karo
  usertable.appendChild(tr); // table me add karo
})


//updating cards
const totaluser = document.querySelector('.total');
const activeuser = document.querySelector('.active');
const signups = document.querySelector('.signups');
//totaluser
totaluser.textContent = users.length;
//activeuser
const activeCount = users.filter(u => u.isActive).length;
activeuser.textContent = activeCount;
//newsignup
let twodays = new Date;
twodays.setDate(twodays.getDate()-2)
const newSignupsCount = users.filter(u => new Date(u.signupDate) >= twodays).length;
signups.textContent = newSignupsCount;

//logout
const logout = document.querySelector('.logout')
logout.addEventListener('click',(e)=>{
  e.preventDefault();
  localStorage.removeItem('loggedInUser')
  window.location.href = 'index.html'
})

//switching-sections
const dashsec = document.querySelector('.container')
const settingsec = document.querySelector('.delete')
const usersLink = document.querySelector('aside .links .settings');
const dashboardLink = document.querySelector('aside .links .dashboard');
window.addEventListener('load',()=>{
  dashsec.style.display = 'block'
})
dashboardLink.addEventListener('click',()=>{
  settingsec.style.display = 'none'
  dashsec.style.display = 'block'
});

usersLink.addEventListener('click',(e)=>{
  e.preventDefault();
  settingsec.style.display = 'block'
  dashsec.style.display = 'none'
});

//deactivation
const deactivatebtn = document.querySelector('.deactivate')
const msgbox = document.querySelector('.cnfrm-msg')
const no = document.querySelector('.no')
const yes = document.querySelector('.yes')
deactivatebtn.addEventListener('click', () => {
    
    msgbox.style.display = 'block'
    msgbox.style.backdropfilter = 'blur(10px)'

});
no.addEventListener('click',()=>{
  msgbox.style.display = 'none'
})
yes.addEventListener('click',()=>{
   const loggedInUser = JSON.parse(localStorage.getItem('loggedInUser'));
    let users = JSON.parse(localStorage.getItem('users')) || [];

    // Remove user from users array
    users = users.filter(u => u.email !== loggedInUser.email);
    localStorage.setItem('users', JSON.stringify(users));

    // Logout
    localStorage.removeItem('loggedInUser');
    window.location.href = 'signup.html';
})
