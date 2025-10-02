// Mobile menu functionality
document.addEventListener("DOMContentLoaded", () => {
  const mobileMenuToggle = document.querySelector(".mobile-menu-toggle")
  const nav = document.querySelector(".nav")

  mobileMenuToggle.addEventListener("click", () => {
    nav.classList.toggle("active")
    mobileMenuToggle.classList.toggle("active")
  })

  // Smooth scrolling for navigation links
  const navLinks = document.querySelectorAll(".nav-link")
  navLinks.forEach((link) => {
    link.addEventListener("click", function (e) {
      e.preventDefault()

      // Remove active class from all links
      navLinks.forEach((l) => l.classList.remove("active"))

      // Add active class to clicked link
      this.classList.add("active")

      // Close mobile menu if open
      nav.classList.remove("active")
      mobileMenuToggle.classList.remove("active")
    })
  })

  // Header scroll effect
  let lastScrollTop = 0
  const header = document.querySelector(".header")

  window.addEventListener("scroll", () => {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop

    // if (scrollTop > lastScrollTop) {
    //   // Scrolling down
    //   header.style.transform = "translateY(-100%)"
    // } else {
    //   // Scrolling up
    //   header.style.transform = "translateY(0)"
    // }

    lastScrollTop = scrollTop
  })

  // Add transition to header
  header.style.transition = "transform 0.3s ease-in-out"

  initializeBrandSlider()
})
/* --- scroll header ---- */
    window.addEventListener("scroll", function () {
        const header = document.querySelector(".header");
        if (window.scrollY > 0) {
            header.classList.add("scrolled");
        } else {
            header.classList.remove("scrolled");
        }
    });
let currentSlide = 0
const brandSlides = [
  [
    { name: "CUTS", type: "normal" },
    { name: "dolce vita", type: "normal" },
    { name: "DIFF", type: "normal" },
    { name: "DSW", type: "circle" },
    { name: "DIME", type: "normal" },
    { name: "DURACELL®", type: "normal" },
  ],
  [
    { name: "NIKE", type: "normal" },
    { name: "ADIDAS", type: "normal" },
    { name: "PUMA", type: "circle" },
    { name: "REEBOK", type: "normal" },
    { name: "VANS", type: "normal" },
    { name: "CONVERSE", type: "normal" },
  ],
  [
    { name: "APPLE", type: "normal" },
    { name: "SAMSUNG", type: "normal" },
    { name: "GOOGLE", type: "circle" },
    { name: "MICROSOFT", type: "normal" },
    { name: "AMAZON", type: "normal" },
    { name: "META", type: "normal" },
  ],
]

function initializeBrandSlider() {
  updateSliderContent()

  // Auto-advance slider every 5 seconds
  setInterval(() => {
    nextSlide()
  }, 5000)
}

function updateSliderContent() {
  const brandSlide = document.querySelector(".brand-slide")
  if (!brandSlide) return

  // Clear current content
  brandSlide.innerHTML = ""

  // Add new brand logos
  brandSlides[currentSlide].forEach((brand) => {
    const logoDiv = document.createElement("div")
    logoDiv.className = brand.type === "circle" ? "brand-logo circle" : "brand-logo"
    logoDiv.innerHTML = brand.name
    brandSlide.appendChild(logoDiv)
  })

  // Trigger animation
  brandSlide.classList.remove("active")
  setTimeout(() => {
    brandSlide.classList.add("active")
  }, 50)
}

function nextSlide() {
  currentSlide = (currentSlide + 1) % brandSlides.length
  updateSliderContent()
}

function previousSlide() {
  currentSlide = (currentSlide - 1 + brandSlides.length) % brandSlides.length
  updateSliderContent()
}

// Add mobile menu styles dynamically
const style = document.createElement("style")
style.textContent = `
    @media (max-width: 768px) {
        .nav {
            position: fixed;
            top: 71px;
            left: 0;
            right: 0;
            background-color: #fff;
            backdrop-filter: blur(10px);
            padding: 20px;
            transform: translateY(-100%);
            opacity: 0;
            transition: all 0.3s ease;
        }
        
        .nav.active {
            display: block;
            transform: translateY(0);
            opacity: 1;
        }
        
        .nav-list {
            flex-direction: column;
            gap: 20px;
            align-items: center;
            padding: 0;
        }
        
        .mobile-menu-toggle.active span:nth-child(1) {
            transform: rotate(45deg) translate(5px, 5px);
        }
        
        .mobile-menu-toggle.active span:nth-child(2) {
            opacity: 0;
        }
        
        .mobile-menu-toggle.active span:nth-child(3) {
            transform: rotate(-45deg) translate(7px, -6px);
        }
    }
`
document.head.appendChild(style)