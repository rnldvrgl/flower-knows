// WAIT FOR DOM TO LOAD
document.addEventListener("DOMContentLoaded", function () {
  const hamburger = document.getElementById("hamburger")
  const navLeft = document.querySelector(".nav-left")
  const navRight = document.querySelector(".nav-right")

  if (hamburger) {
    hamburger.addEventListener("click", function () {
      // Toggle active class on hamburger icon
      hamburger.classList.toggle("active")
      // Toggle active class on both nav menus
      if (navLeft) navLeft.classList.toggle("active")
      if (navRight) navRight.classList.toggle("active")
    })
  }

  const header = document.querySelector(".header")

  window.addEventListener("scroll", function () {
    // Add shadow when scrolled down more than 50px
    if (window.scrollY > 50) {
      header.classList.add("scrolled")
    } else {
      header.classList.remove("scrolled")
    }
  })

  // HERO SLIDESHOW FUNCTIONALITY
  const slides = document.querySelectorAll(".slide")
  const dots = document.querySelectorAll(".dot")
  const prevBtn = document.getElementById("prevSlide")
  const nextBtn = document.getElementById("nextSlide")
  const slideshowContainer = document.querySelector(".slideshow-container")

  let currentSlide = 0
  let slideInterval
  const slideDelay = 4000 // 4 seconds between slides

  // Function to show a specific slide
  function showSlide(index) {
    // Wrap around if index is out of bounds
    if (index >= slides.length) {
      currentSlide = 0
    } else if (index < 0) {
      currentSlide = slides.length - 1
    } else {
      currentSlide = index
    }

    // Remove active class from all slides and dots
    slides.forEach((slide) => slide.classList.remove("active"))
    dots.forEach((dot) => dot.classList.remove("active"))

    // Add active class to current slide and dot
    slides[currentSlide].classList.add("active")
    dots[currentSlide].classList.add("active")
  }

  // Function to go to next slide
  function nextSlide() {
    showSlide(currentSlide + 1)
  }

  // Function to go to previous slide
  function prevSlide() {
    showSlide(currentSlide - 1)
  }

  // Function to start automatic slideshow
  function startSlideshow() {
    slideInterval = setInterval(nextSlide, slideDelay)
  }

  // Function to stop automatic slideshow
  function stopSlideshow() {
    clearInterval(slideInterval)
  }

  // Event listeners for arrow buttons
  if (prevBtn) {
    prevBtn.addEventListener("click", function () {
      prevSlide()
      stopSlideshow() // Stop auto-play when user clicks
      startSlideshow() // Restart auto-play
    })
  }

  if (nextBtn) {
    nextBtn.addEventListener("click", function () {
      nextSlide()
      stopSlideshow() // Stop auto-play when user clicks
      startSlideshow() // Restart auto-play
    })
  }

  // Event listeners for dots
  dots.forEach((dot, index) => {
    dot.addEventListener("click", function () {
      showSlide(index)
      stopSlideshow() // Stop auto-play when user clicks
      startSlideshow() // Restart auto-play
    })
  })

  // Pause slideshow when hovering over slideshow container
  if (slideshowContainer) {
    slideshowContainer.addEventListener("mouseenter", stopSlideshow)
    slideshowContainer.addEventListener("mouseleave", startSlideshow)
  }

  // Start the slideshow if slides exist
  if (slides.length > 0) {
    startSlideshow()
  }

  // ADD TO CART BUTTON FUNCTIONALITY
  const addToCartButtons = document.querySelectorAll(".btn-small")

  addToCartButtons.forEach((button) => {
    button.addEventListener("click", function () {
      // Get product title from card
      const productCard = this.closest(".product-card")
      const productTitle =
        productCard.querySelector(".product-title").textContent
      const productPrice =
        productCard.querySelector(".product-price").textContent

      // Show simple alert (in a real site, this would add to cart)
      alert(`Added to cart!\n\n${productTitle}\n${productPrice}`)

      // Visual feedback - briefly change button text
      const originalText = this.textContent
      this.textContent = "✓ Added!"
      this.style.background = "#008060"

      setTimeout(() => {
        this.textContent = originalText
        this.style.background = ""
      }, 1500)
    })
  })
})
