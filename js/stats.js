fetch("http://localhost:3000/todos")
  .then(res => res.json())
  .then(data => {
    const tasks = data[0].todolist;

    const total = tasks.length;
    const done = tasks.filter(t => t.is_complete).length;
    const todo = total - done;

    document.getElementById("total-tasks").textContent = "Total de tâches : " + total;
    document.getElementById("done-tasks").textContent = "Tâches terminées : " + done;
    document.getElementById("todo-tasks").textContent = "Tâches à faire : " + todo;
  })
  .catch(err => console.error("Erreur :", err));
