const canvas = document.getElementById("matrixRain");
const ctx = canvas.getContext("2d");

const chars =
  "アイウエオカキクケコサシスセソタチツテトナニヌネノ" +
  "ハヒフヘホマミムメモヤユヨラリルレロワン" +
  "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ:・=+-*";

const fontSize = 16;
let drops = [];
let columns = 0;

function resize() {
  canvas.width = canvas.clientWidth;
  canvas.height = canvas.clientHeight;

  columns = Math.floor(canvas.width / fontSize);

  drops = Array.from({ length: columns }, () => Math.random() * -100);
}

function draw() {
  // Dark transparent overlay creates long trails
  ctx.fillStyle = "rgba(0, 0, 0, 0.045)";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.font = `bold ${fontSize}px monospace`;
  ctx.textAlign = "center";

  drops.forEach((y, i) => {
    const x = i * fontSize;

    const char = chars[Math.floor(Math.random() * chars.length)];

    // Bright leading character
    ctx.fillStyle = "#d5ffdf";
    ctx.shadowColor = "#00ff41";
    ctx.shadowBlur = 12;

    ctx.fillText(char, x, y * fontSize);

    // Reset glow for the next character
    ctx.shadowBlur = 0;

    // Green cascading streams
    if (Math.random() > 0.15) {
      ctx.fillStyle = "#00ff41";
      ctx.fillText(char, x, y * fontSize - fontSize);
    }

    // Different falling speeds
    drops[i] += 0.35 + Math.random() * 0.35;

    // Restart stream
    if (y * fontSize > canvas.height && Math.random() > 0.975) {
      drops[i] = 0;
    }
  });

  requestAnimationFrame(draw);
}

resize();
draw();

window.addEventListener("resize", resize);

const changeThemeBtn = document.getElementById("themeChange");
const styleTheme = document.getElementById("stl");

changeThemeBtn.addEventListener("click", () => {
  changeThemeBtn.classList.add("play");
});

changeThemeBtn.addEventListener("animationend", (e) => {
  if (e.animationName === "scale") {
    const isGreen = styleTheme.getAttribute("href") === "green.css";
    styleTheme.setAttribute("href", isGreen ? "red.css" : "green.css");
  }

  if (e.animationName === "fade") {
    changeThemeBtn.classList.remove("play");
  }
});