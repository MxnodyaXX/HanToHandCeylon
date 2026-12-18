// Spray small orange dots from a point on the screen (used on donate clicks).
export function burst(x: number, y: number, n = 8) {
  if (typeof window === "undefined") return;
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  for (let i = 0; i < n; i++) {
    const s = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    s.classList.add("burst");
    s.innerHTML = '<use href="#orange"/>';
    s.style.left = x - 10 + "px";
    s.style.top = y - 10 + "px";
    document.body.appendChild(s);

    const a = Math.random() * Math.PI * 2;
    const d = 60 + Math.random() * 90;
    const dx = Math.cos(a) * d;
    const dy = Math.sin(a) * d - 60;
    const size = 0.6 + Math.random() * 0.8;
    const rot = (Math.random() - 0.5) * 720;

    s.animate(
      [
        { transform: `translate(0,0) scale(${size}) rotate(0deg)`, opacity: 1 },
        { transform: `translate(${dx}px,${dy}px) scale(${size}) rotate(${rot / 2}deg)`, opacity: 1, offset: 0.5 },
        { transform: `translate(${dx * 1.3}px,${dy + 160}px) scale(${size * 0.8}) rotate(${rot}deg)`, opacity: 0 },
      ],
      { duration: 1100 + Math.random() * 400, easing: "cubic-bezier(.2,.6,.4,1)" }
    ).onfinish = () => s.remove();
  }
}
