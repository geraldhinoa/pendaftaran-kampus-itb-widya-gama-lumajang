document.addEventListener("DOMContentLoaded", function () {
  // --- Mobile Navbar Toggle ---
  const hamburger = document.querySelector(".hamburger");
  const navMenu = document.querySelector(".nav-menu");

  hamburger.addEventListener("click", () => {
    hamburger.classList.toggle("active");
    navMenu.classList.toggle("active");
  });

  document.querySelectorAll(".nav-link").forEach((n) =>
    n.addEventListener("click", () => {
      hamburger.classList.remove("active");
      navMenu.classList.remove("active");
    })
  );

  // --- FAQ Accordion ---
  const faqItems = document.querySelectorAll(".faq-item");

  faqItems.forEach((item) => {
    const question = item.querySelector(".faq-question");

    question.addEventListener("click", () => {
      // Close other open items
      faqItems.forEach((otherItem) => {
        if (otherItem !== item && otherItem.classList.contains("active")) {
          otherItem.classList.remove("active");
        }
      });

      // Toggle current item
      item.classList.toggle("active");
    });
  });

  // --- Multi-Step Form Logic (Enhanced Validation) ---
  const form = document.getElementById("regForm");
  const prevBtn = document.getElementById("prevBtn");
  const nextBtn = document.getElementById("nextBtn");
  const formSteps = document.querySelectorAll(".form-step");
  const progressBar = document.getElementById("progressBar");
  const successMessage = document.getElementById("successMessage");

  let currentStep = 0;

  function showStep(stepIndex) {
    formSteps.forEach((step, index) => {
      step.classList.toggle("active", index === stepIndex);
    });

    // Update progress bar
    const progressPercentage = ((stepIndex + 1) / formSteps.length) * 100;
    progressBar.style.width = progressPercentage + "%";

    // Update button visibility
    prevBtn.style.display = stepIndex === 0 ? "none" : "inline";
    nextBtn.innerHTML =
      stepIndex === formSteps.length - 1 ? "Kirim" : "Selanjutnya";
  }

  function validateStep() {
    const currentFormStep = formSteps[currentStep];
    const requiredFields = currentFormStep.querySelectorAll("[required]");
    let isValid = true;

    requiredFields.forEach((field) => {
      const errorMessage = field.nextElementSibling;
      // Reset previous error state
      field.classList.remove("error");
      if (errorMessage && errorMessage.classList.contains("error-message")) {
        errorMessage.textContent = "";
      }

      if (!field.value.trim()) {
        isValid = false;
        field.classList.add("error");
        if (errorMessage && errorMessage.classList.contains("error-message")) {
          errorMessage.textContent = "Field ini wajib diisi.";
        }
      } else if (field.type === "email" && !validateEmail(field.value)) {
        isValid = false;
        field.classList.add("error");
        if (errorMessage && errorMessage.classList.contains("error-message")) {
          errorMessage.textContent = "Format email tidak valid.";
        }
      } else if (field.id === "nik" && field.value.length !== 16) {
        isValid = false;
        field.classList.add("error");
        if (errorMessage && errorMessage.classList.contains("error-message")) {
          errorMessage.textContent = "NIK harus 16 digit.";
        }
      }
    });

    return isValid;
  }

  function validateEmail(email) {
    const re =
      /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
    return re.test(String(email).toLowerCase());
  }

  function changeStep(stepChange) {
    if (stepChange > 0 && !validateStep()) {
      return; // Don't proceed if validation fails
    }

    currentStep += stepChange;

    if (currentStep >= formSteps.length) {
      // If it's the last step, show success message
      form.style.display = "none";
      progressBar.parentElement.style.display = "none";
      successMessage.style.display = "block";
      // In a real application, you would send data to a server here
      console.log("Form submitted successfully!");
      return;
    }

    showStep(currentStep);
  }

  // Attach event listeners to buttons
  prevBtn.addEventListener("click", () => changeStep(-1));
  nextBtn.addEventListener("click", () => changeStep(1));

  // Initial display
  showStep(currentStep);

  // --- Testimoni Slider (BARU!) ---
  const testimoniItems = document.querySelectorAll(".testimoni-item");
  const dots = document.querySelectorAll(".dot");
  let slideIndex = 1;

  function currentSlide(n) {
    showSlides((slideIndex = n));
  }

  function showSlides(n) {
    if (n > testimoniItems.length) {
      slideIndex = 1;
    }
    if (n < 1) {
      slideIndex = testimoniItems.length;
    }

    testimoniItems.forEach((item) => item.classList.remove("active"));
    dots.forEach((dot) => dot.classList.remove("active"));

    testimoniItems[slideIndex - 1].classList.add("active");
    dots[slideIndex - 1].classList.add("active");
  }

  // Auto-advance slider
  setInterval(() => {
    slideIndex++;
    showSlides(slideIndex);
  }, 5000); // Change slide every 5 seconds

  // --- Fade In Animation on Scroll (BARU!) ---
  const faders = document.querySelectorAll(".fade-in");
  const appearOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -100px 0px",
  };

  const appearOnScroll = new IntersectionObserver(function (
    entries,
    appearOnScroll
  ) {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) {
        return;
      } else {
        entry.target.classList.add("visible");
        appearOnScroll.unobserve(entry.target);
      }
    });
  },
  appearOptions);

  faders.forEach((fader) => {
    appearOnScroll.observe(fader);
  });

  // --- Scroll to Top Button (BARU!) ---
  const scrollToTopBtn = document.getElementById("scrollToTopBtn");

  window.onscroll = function () {
    if (
      document.body.scrollTop > 300 ||
      document.documentElement.scrollTop > 300
    ) {
      scrollToTopBtn.style.display = "block";
    } else {
      scrollToTopBtn.style.display = "none";
    }
  };

  scrollToTopBtn.addEventListener("click", function () {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  });
});
