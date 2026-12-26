// Fade each block in when it scrolls into view.
const blocks = document.querySelectorAll(".animate")
const seen = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return
    entry.target.classList.add("show")
    seen.unobserve(entry.target)
  })
}, { rootMargin: "0px 0px -5% 0px" })
blocks.forEach((block) => seen.observe(block))
