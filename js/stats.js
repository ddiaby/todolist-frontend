async function loadStats() {
  const res = await fetch("http://localhost:3000/todos");
  const data = await res.json();

  // IMPORTANT : ton backend renvoie un tableau contenant un objet {todolist: [...]}
  const tasks = data[0].todolist;

  const total = tasks.length;
  const done = tasks.filter(t => t.is_complete).length;
  const todo = total - done;

  document.getElementById("total").textContent = total;
  document.getElementById("done").textContent = done;
  document.getElementById("todo").textContent = todo;
  document.getElementById("center-number").textContent = `${done} / ${total}`;

  drawDonut(done, total);
}

function drawDonut(done, total) {
  const canvas = document.getElementById("chart");
  const ctx = canvas.getContext("2d"); // ⚠️ ici il ne doit pas être null

  const size = Math.min(window.innerWidth, 320);
  canvas.width = size;
  canvas.height = size;

  const cx = size / 2;
  const cy = size / 2;
  const radius = size * 0.38;
  const hole = radius * 0.55;

  const angleDone = total === 0 ? 0 : (done / total) * 2 * Math.PI;
  let progress = 0;
  const steps = 60;

  function animate() {
    progress++;
    const current = angleDone * (progress / steps);

    ctx.clearRect(0, 0, size, size);

    // background circle
    ctx.beginPath();
    ctx.arc(cx, cy, radius, 0, 2 * Math.PI);
    ctx.fillStyle = "#eee";
    ctx.fill();

    // done slice
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.arc(cx, cy, radius, -Math.PI / 2, -Math.PI / 2 + current);
    ctx.closePath();
    ctx.fillStyle = "#4caf50";
    ctx.fill();

    // todo slice
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.arc(cx, cy, radius, -Math.PI / 2 + current, -Math.PI / 2 + 2 * Math.PI);
    ctx.closePath();
    ctx.fillStyle = "#ff9800";
    ctx.fill();

    // hole
    ctx.beginPath();
    ctx.arc(cx, cy, hole, 0, 2 * Math.PI);
    ctx.fillStyle = "#fff";
    ctx.fill();

    if (progress < steps) requestAnimationFrame(animate);
  }

  animate();
}

window.addEventListener("resize", loadStats);
loadStats();
