const button = document.getElementById("contactBtn");
const message = document.getElementById("contactMsg");

button.addEventListener("click", () => {
  message.textContent = "You can reach me at: myemail@example.com";
});
