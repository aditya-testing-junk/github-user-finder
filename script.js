const searchBtn = document.getElementById("searchBtn");
const usernameInput = document.getElementById("usernameInput");
const userCard = document.getElementById("userCard");
const errorText = document.getElementById("error");

searchBtn.addEventListener("click", () => {
  const username = usernameInput.value.trim();
  if (username === "") {
    showError("Please enter a username!");
    return;
  }
  fetchUser(username);
});

usernameInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") searchBtn.click();
});

async function fetchUser(username) {
  const url = `https://api.github.com/users/${username}`;
  errorText.textContent = "";
  userCard.classList.add("hidden");

  try {
    const res = await fetch(url);
    if (!res.ok) throw new Error("User not found");
    const data = await res.json();

    document.getElementById("avatar").src = data.avatar_url;
    document.getElementById("name").textContent = data.name || data.login;
    document.getElementById("bio").textContent = data.bio || "No bio available.";
    document.getElementById("followers").textContent = data.followers;
    document.getElementById("repos").textContent = data.public_repos;
    document.getElementById("profileLink").href = data.html_url;

    userCard.classList.remove("hidden");
  } catch (err) {
    showError("User not found 😢");
  }
}

function showError(msg) {
  errorText.textContent = msg;
}