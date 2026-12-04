/* ==============================================================
   Lume C. Co: small bits of interactivity
   1. Mobile menu open/close
   2. Header shadow once you scroll
   3. Hide the sticky mobile button while the quote form is on screen
   4. Gentle fade-in of sections
   5. Quote form: check fields, send to Formspree, show a thank-you
   ============================================================== */

document.addEventListener("DOMContentLoaded", () => {
  /* ---------- 1. Mobile menu ---------- */
  const toggle = document.querySelector(".nav-toggle");
  const nav = document.getElementById("site-nav");

  const closeMenu = () => {
    nav.classList.remove("is-open");
    toggle.setAttribute("aria-expanded", "false");
  };

  toggle.addEventListener("click", () => {
    const open = nav.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", String(open));
  });

  // Close the menu after tapping a link, or pressing Escape
  nav.querySelectorAll("a").forEach((link) => link.addEventListener("click", closeMenu));
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && nav.classList.contains("is-open")) {
      closeMenu();
      toggle.focus();
    }
  });

  /* ---------- 2. Header shadow on scroll ---------- */
  const header = document.querySelector(".site-header");
  const onScroll = () => header.classList.toggle("is-scrolled", window.scrollY > 8);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  /* ---------- 3. Sticky mobile CTA ---------- */
  // IntersectionObserver = the browser tells us when an element enters/leaves the screen
  const mobileCta = document.getElementById("mobile-cta");
  const hero = document.querySelector(".hero");
  const quote = document.getElementById("quote");
  const footer = document.querySelector(".site-footer");
  const onScreen = new Set();

  if ("IntersectionObserver" in window) {
    const ctaObserver = new IntersectionObserver((entries) => {
      entries.forEach((en) => (en.isIntersecting ? onScreen.add(en.target) : onScreen.delete(en.target)));
      // Hide while the hero (it has its own buttons), the form, or the footer is visible
      mobileCta.classList.toggle("is-hidden", onScreen.has(quote) || onScreen.has(footer) || onScreen.has(hero));
    }, { threshold: 0.15 });
    [hero, quote, footer].forEach((el) => ctaObserver.observe(el));
  }

  /* ---------- 4. Fade-in on scroll ---------- */
  const revealEls = document.querySelectorAll(".section-head, .service-card, .badge, .step, .work-media, .form-card");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if ("IntersectionObserver" in window && !reduceMotion) {
    revealEls.forEach((el) => el.classList.add("reveal"));
    const revealObserver = new IntersectionObserver((entries, obs) => {
      entries.forEach((en) => {
        if (en.isIntersecting) {
          en.target.classList.add("is-visible");
          obs.unobserve(en.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    revealEls.forEach((el) => revealObserver.observe(el));
  }

  /* ---------- 5. Quote form ---------- */
  const form = document.getElementById("quote-form");
  const status = form.querySelector(".form-status");
  const submitBtn = form.querySelector('button[type="submit"]');
  const success = document.getElementById("form-success");

  const messages = {
    name: "Please enter your name.",
    phone: "Please enter a phone number we can reach you at.",
    email: "Please enter a valid email address.",
    service: "Please choose a service.",
    message: "Please tell us a little about the project.",
  };

  // Show or clear an error message under one field
  const setError = (input, text) => {
    const field = input.closest(".field");
    let err = field.querySelector(".field-error");
    if (text) {
      if (!err) {
        err = document.createElement("p");
        err.className = "field-error";
        err.id = input.id + "-error";
        field.appendChild(err);
      }
      err.textContent = text;
      field.classList.add("has-error");
      input.setAttribute("aria-invalid", "true");
      input.setAttribute("aria-describedby", err.id);
    } else {
      if (err) err.remove();
      field.classList.remove("has-error");
      input.removeAttribute("aria-invalid");
      input.removeAttribute("aria-describedby");
    }
  };

  const validate = () => {
    let firstBad = null;
    Object.keys(messages).forEach((name) => {
      const input = form.elements[name];
      const ok = input.value.trim() !== "" && input.checkValidity();
      setError(input, ok ? "" : messages[name]);
      if (!ok && !firstBad) firstBad = input;
    });
    if (firstBad) firstBad.focus();
    return !firstBad;
  };

  // Clear a field's error as soon as the person fixes it
  form.addEventListener("input", (e) => {
    if (e.target.closest(".field.has-error") && e.target.value.trim()) setError(e.target, "");
  });

  const SUBMIT_LABEL = "Request My Free Quote";
  const RESET_LABEL = "Submit Another Request";
  let submitted = false;

  // After a successful send: keep what they typed, but gray it out and lock it
  const lockForm = () => {
    submitted = true;
    form.classList.add("is-submitted");
    form.querySelectorAll("input, select, textarea").forEach((el) => (el.disabled = true));
    submitBtn.textContent = RESET_LABEL;
  };

  // "Submit Another Request": clear everything and start fresh
  const unlockForm = () => {
    submitted = false;
    form.reset();
    form.classList.remove("is-submitted");
    form.querySelectorAll("input, select, textarea").forEach((el) => (el.disabled = false));
    success.hidden = true;
    submitBtn.textContent = SUBMIT_LABEL;
    form.elements.name.focus();
  };

  form.addEventListener("submit", async (e) => {
    e.preventDefault(); // stay on this page
    if (submitted) return unlockForm();
    status.textContent = "";
    status.classList.remove("is-error");
    if (!validate()) return;

    if (form.action.includes("FORM_ID_HERE")) {
      status.textContent = "This form isn't connected yet. Please call 317-371-3902 or email Lumenc.co@gmail.com.";
      status.classList.add("is-error");
      console.warn("Formspree is not set up: replace FORM_ID_HERE in index.html (see README).");
      return;
    }

    submitBtn.disabled = true;
    submitBtn.textContent = "Sending…";

    try {
      const res = await fetch(form.action, {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" }, // tells Formspree to reply with data, not a new page
      });
      if (!res.ok) throw new Error("Request failed: " + res.status);

      submitBtn.disabled = false;
      lockForm();
      success.hidden = false;
      success.focus(); // move screen readers to the thank-you message
    } catch (err) {
      status.textContent = "Sorry, something went wrong. Please try again, or call us at 317-371-3902.";
      status.classList.add("is-error");
      submitBtn.disabled = false;
      submitBtn.textContent = SUBMIT_LABEL;
    }
  });

  /* Keep the copyright year current */
  document.getElementById("year").textContent = new Date().getFullYear();
});
