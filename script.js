const btn = document.querySelectorAll("button");
const cookie = document.querySelector(".cookie-container");
const accept = document.getElementById("accept");

if (document.cookie.includes("accepted=true")) {
  cookie.hidden = true;
}

btn.forEach((button) => {
  button.addEventListener("click", () => {
    cookie.hidden = true;
  });
});

accept.addEventListener("click", () => {
  document.cookie = "accepted=true; max-age=" + 60 * 60 * 24 * 365 + ";path=/";
});
