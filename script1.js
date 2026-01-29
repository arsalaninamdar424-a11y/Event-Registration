// document.getElementById("eventForm").addEventListener("submit", function(e) {
//   e.preventDefault();
//   document.getElementById("successMsg").innerText =
//     "Registration successful! Thank you for signing up.";
//   this.reset();
// });

const submit = document.getElementById("eventForm");
const message = document.getElementById("successMsg");

submit.addEventListener("submit", ((raza) => {
  raza.preventDefault();
  message.innerText = "Registration successful! Thank you for signing up.";

}))