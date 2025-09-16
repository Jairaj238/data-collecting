// LocalStorage based Demo DB
let users = JSON.parse(localStorage.getItem("users") || "[]");
let currentUser = JSON.parse(localStorage.getItem("currentUser") || "null");

// Signup
function signup(e){
  e.preventDefault();
  const name = document.getElementById("signupName").value;
  const email = document.getElementById("signupEmail").value;
  const password = document.getElementById("signupPassword").value;
  users.push({ name, email, password, skills:[], bio:"" });
  localStorage.setItem("users", JSON.stringify(users));
  alert("Signup successfully! Please login.");
  window.location.href = "login.html";
}

// Login
function login(e){
  e.preventDefault();
  const email = document.getElementById("loginEmail").value;
  const password = document.getElementById("loginPassword").value;
  const user = users.find(u=>u.email===email && u.password===password);
  if(user){
    currentUser = user;
    localStorage.setItem("currentUser", JSON.stringify(user));
    alert("Login successful!");
    window.location.href = "profile.html";
  } else {
    alert("Invalid credentials!");
  }
}

// Save Profile
function saveProfile(){
  const name = document.getElementById("profileName").value;
  const bio = document.getElementById("profileBio").value;
  const skills = document.getElementById("profileSkills").value.split(",").map(s=>s.trim());

  currentUser.name = name;
  currentUser.bio = bio;
  currentUser.skills = skills;

  users = users.map(u => u.email===currentUser.email ? currentUser : u);
  localStorage.setItem("users", JSON.stringify(users));
  localStorage.setItem("currentUser", JSON.stringify(currentUser));

  document.getElementById("profilePreview").innerHTML = `
    <h3>${name}</h3>
    <p>${bio}</p>
    <p><b>Skills:</b> ${skills.join(", ")}</p>
  `;
  alert("Profile updated!");
}

// Search
function searchStudents(){
  const q = document.getElementById("searchInput").value.toLowerCase();
  const results = users.filter(u=>u.name.toLowerCase().includes(q) || (u.skills||[]).join().toLowerCase().includes(q));
  const container = document.getElementById("results");
  container.innerHTML = results.map(u=>`<div class='card student'><h4>${u.name}</h4><p>${u.bio||''}</p><small>${(u.skills||[]).join(', ')}</small></div>`).join('');
}

// Dashboard
if(document.getElementById("totalUsers")){
  document.getElementById("totalUsers").textContent = users.length;
  document.getElementById("activeProfiles").textContent = users.filter(u=>u.skills && u.skills.length).length;
  document.getElementById("recentUsers").innerHTML = users.slice(-5).map(u=>`<div>${u.name}</div>`).join('');
}
