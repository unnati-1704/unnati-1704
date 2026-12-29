// Say hello popup
function openHello() {
  const box = document.getElementById("hello");
  box.hidden = !box.hidden;
  document.getElementById("helloBtn").setAttribute("aria-expanded", !box.hidden);
  if (!box.hidden) box.scrollIntoView({ behavior: "smooth", block: "nearest" });
}

// Twinkling stars
for (let n = 0; n < 80; n++) {
  const star = document.createElement("div");
  const size = Math.random() * 2 + 1;
  star.className = "star";
  star.style.cssText = `width:${size}px;height:${size}px;left:${Math.random() * 100}%;top:${Math.random() * 100}%;animation-delay:${Math.random() * 3}s`;
  document.body.appendChild(star);
}

// Typing effect
const words = ["BTech Student", "Learning Web Development and CyberSecurity", "Exploring Java and SQL"];
let w = 0, c = 0, step = 1;
(function type() {
  c += step;
  document.getElementById("type").textContent = words[w].slice(0, c) + "|";
  let wait = step > 0 ? 90 : 40;
  if (c === words[w].length) { step = -1; wait = 1500; }
  else if (c === 0) { step = 1; w = (w + 1) % words.length; }
  setTimeout(type, wait);
})();

// Joke and quote
const lines = [
  "💡 Small steps every day build big things.",
  "😄 Why do programmers prefer dark mode? Because light attracts bugs!"
];
let i = 0;
setInterval(() => {
  i = 1 - i;
  document.getElementById("fun").textContent = lines[i];
}, 6000);