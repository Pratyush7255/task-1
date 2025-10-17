// Custom Cursor
const cursor = document.getElementById("cursor");
const follower = document.getElementById("cursorFollower");
let mouseX = 0, mouseY = 0, fx = 0, fy = 0;

document.addEventListener("mousemove", (e) => {
  mouseX = e.clientX;
  mouseY = e.clientY;
  cursor.style.left = mouseX + "px";
  cursor.style.top = mouseY + "px";
});

function follow() {
  fx += (mouseX - fx) * 0.1;
  fy += (mouseY - fy) * 0.1;
  follower.style.left = fx + "px";
  follower.style.top = fy + "px";
  requestAnimationFrame(follow);
}
follow();

// Scroll Progress Bar
const scrollBar = document.getElementById("scrollProgress");
window.addEventListener("scroll", () => {
  const scrollTop = window.scrollY;
  const docHeight = document.body.scrollHeight - window.innerHeight;
  const width = (scrollTop / docHeight) * 100;
  scrollBar.style.width = width + "%";
});

// Navbar scroll shadow
const navbar = document.getElementById("navbar");
window.addEventListener("scroll", () => {
  if (window.scrollY > 50) navbar.classList.add("scrolled");
  else navbar.classList.remove("scrolled");
});

// Mobile menu
document.getElementById("mobileMenuBtn").addEventListener("click", () => {
  document.getElementById("navMenu").classList.toggle("active");
});
