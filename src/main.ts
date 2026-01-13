import "./style.css";

const form = document.getElementById("quoteForm") as HTMLFormElement;
const status = document.getElementById("status") as HTMLParagraphElement;

form.addEventListener("submit", (e) => {
  e.preventDefault();
  status.textContent = "Thank you! We’ll contact you shortly.";
  form.reset();
});
