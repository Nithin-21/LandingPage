import "./style.css";
import { renderLanding } from "./landing";

const app = document.getElementById("app");

if (!app) {
  throw new Error("Root container not found");
}

app.innerHTML = renderLanding();

// Form handling
const form = document.getElementById("quoteForm") as HTMLFormElement;
const statusDiv = document.getElementById("status") as HTMLDivElement;

if (form) {
  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const formData = new FormData(form);
    const data = {
      name: (document.getElementById("name") as HTMLInputElement)?.value,
      email: (document.getElementById("email") as HTMLInputElement)?.value,
      phone: (document.getElementById("phone") as HTMLInputElement)?.value,
      company: (document.getElementById("company") as HTMLInputElement)?.value,
      project: (document.getElementById("project") as HTMLTextAreaElement)?.value,
    };

    try {
      // Simulate API call with local storage
      localStorage.setItem("lastFormSubmission", JSON.stringify(data));
      
      statusDiv.textContent = "✓ Thank you! We'll be in touch within 24 hours.";
      statusDiv.classList.add("success");
      statusDiv.classList.remove("error");
      
      form.reset();
      
      setTimeout(() => {
        statusDiv.textContent = "";
        statusDiv.classList.remove("success");
      }, 5000);
    } catch (error) {
      statusDiv.textContent = "✗ Something went wrong. Please try again.";
      statusDiv.classList.add("error");
      statusDiv.classList.remove("success");
    }
  });
}

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    const href = (this as HTMLAnchorElement).getAttribute("href");
    if (href && href !== "#") {
      e.preventDefault();
      const target = document.querySelector(href);
      if (target) {
        target.scrollIntoView({ behavior: "smooth" });
      }
    }
  });
});

// Add animation observer for scroll animations
const observerOptions = {
  threshold: 0.1,
  rootMargin: "0px 0px -50px 0px",
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("animate-in");
    }
  });
}, observerOptions);

document.querySelectorAll(".card, .testimonial, .step").forEach((el) => {
  observer.observe(el);
});
