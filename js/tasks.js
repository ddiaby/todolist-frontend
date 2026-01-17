// Récupérer le prénom
const prenom = localStorage.getItem("prenom");
const welcome = document.getElementById("welcome");
if (prenom) {
  welcome.textContent = "Bonjour " + prenom + " 👋";
}

// Récupérer les tâches depuis l'API
fetch("http://localhost:3000/todos")
  .then(res => res.json())
  .then(data => {
    const tasks = data[0].todolist;
    const taskList = document.getElementById("task-list");
    taskList.innerHTML = "";

    tasks.forEach(task => {
      const li = document.createElement("li");
      li.textContent = task.text + " ";

      const button = document.createElement("button");
      button.textContent = "Détails";
      button.addEventListener("click", () => {
        window.location.href = "task-detail.html?id=" + task.id;
      });

      li.appendChild(button);
      taskList.appendChild(li);
    });
  })
  .catch(err => console.error("Erreur :", err));
