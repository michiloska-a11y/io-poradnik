const paymentLink = ""; // https://www.naffy.io/michal-loska/insulinoopornosc-w-15-min-v02

document.documentElement.classList.add("js");

const checkoutNote = document.querySelector("#checkout-note");
document.querySelectorAll("[data-checkout]").forEach((link) => {
  if (paymentLink.trim()) {
    link.href = paymentLink.trim();
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.removeAttribute("data-checkout");
    checkoutNote.textContent = "Po kliknięciu przejdziesz do bezpiecznej płatności na wybranej platformie.";
    checkoutNote.classList.add("checkout-ready");
  } else {
    link.addEventListener("click", (event) => {
      event.preventDefault();
      checkoutNote.textContent = "To wersja demonstracyjna — płatność nie jest uruchomiona. Wstaw link do koszyka w polu paymentLink na początku pliku script.js.";
      checkoutNote.focus?.();
    });
  }
});

const year = document.querySelector("#year");
if (year) year.textContent = new Date().getFullYear();

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const revealItems = document.querySelectorAll("[data-reveal]");
if ("IntersectionObserver" in window && !reduceMotion) {
  revealItems.forEach((item) => item.classList.add("reveal-pending"));
  const observer = new IntersectionObserver((entries, currentObserver) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.remove("reveal-pending");
        entry.target.classList.add("is-visible");
        currentObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealItems.forEach((item) => observer.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add("is-visible"));
}

