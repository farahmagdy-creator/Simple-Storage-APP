const loginBtn = document.getElementById("loginBtn");
const logoutBtn = document.getElementById("logoutBtn");
const usernameInput = document.getElementById("username");
const welcomeMsg = document.getElementById("welcomeMsg");

function setCookie(name, value, days) {
  const d = new Date();
  d.setTime(d.getTime() + days * 24 * 60 * 60 * 1000);
  document.cookie = `${name}=${value};expires=${d.toUTCString()};path=/`;
}

function getCookie(name) {
  const cookies = document.cookie.split("; ");
  for (let c of cookies) {
    let [key, value] = c.split("=");
    if (key === name) return value;
  }
  return null;
}

loginBtn.onclick = () => {
  const user = usernameInput.value.trim();
  if (user) {
    setCookie("user", user, 7);
    welcomeMsg.textContent = `Welcome ${user}`;
  }
};

logoutBtn.onclick = () => {
  setCookie("user", "", -1);
  welcomeMsg.textContent = "";
};

const savedUser = getCookie("user");
if (savedUser) welcomeMsg.textContent = `Welcome ${savedUser}`;

const modeBtn = document.getElementById("modeBtn");

if (localStorage.getItem("mode") === "dark") {
  document.body.classList.add("dark");
}

modeBtn.onclick = () => {
  document.body.classList.toggle("dark");
  localStorage.setItem(
    "mode",
    document.body.classList.contains("dark") ? "dark" : "light"
  );
};

let count = sessionStorage.getItem("count");
count = count ? ++count : 1;
sessionStorage.setItem("count", count);

document.getElementById("counterText").textContent =
  `You visited this page ${count} times`;