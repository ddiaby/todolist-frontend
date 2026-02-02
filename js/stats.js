const totalEl = document.getElementById("total-tasks");
const doneEl = document.getElementById("done-tasks");
const todoEl = document.getElementById("todo-tasks");
const ctx = document.getElementById("tasks-chart").getContext("2d");

async function updateStats() {
  try {
    const res = await fetch("http://localhost:3000/todos");
    const data = await res.json();

    const tasks = data[0].todolist;
    const total = tasks.length;
    const done = tasks.filter(t => t.is_complete).length;
    const todo = total - done;

    totalEl.textContent = `Total de tâches : ${total}`;
    doneEl.textContent = `Tâches terminées : ${done}`;
    todoEl.textContent = `Tâches à faire : ${todo}`;

    new Chart(ctx, {
      type: 'doughnut',
      data: {
        labels: ['À faire', 'Terminées'],
        datasets: [{
          data: [todo, done],
          backgroundColor: ['#ff9800', '#4caf50'],
          borderWidth: 1
        }]
      },
      options: {
        plugins: {
          legend: { position: 'bottom' },
          title: { display: true, text: 'Répartition des tâches' }
        }
      }
    });
  } catch (err) {
    console.error(err);
  }
}

updateStats();
