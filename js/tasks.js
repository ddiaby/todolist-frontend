const welcome = document.getElementById("welcome");
const prenom = localStorage.getItem("prenom");
welcome.textContent = prenom ? "Bonjour " + prenom + " 👋" : "Bonjour 👋";

const taskList = document.getElementById("task-list");
const successMsg = document.getElementById("message-success");
const errorMsg = document.getElementById("message-error");

async function loadTasks() {
  const res = await fetch("http://localhost:3000/todos");
  const data = await res.json();

  // Si ton backend renvoie [{todolist:[...]}]
  const tasks = data[0]?.todolist || data;

  taskList.innerHTML = "";

  if (tasks.length === 0) {
    taskList.innerHTML = "<li>Aucune tâche disponible</li>";
    return;
  }

  tasks.forEach(task => {
    const li = document.createElement("li");

    const span = document.createElement("span");
    span.textContent = task.text;
    span.className = task.is_complete ? "status-done" : "status-todo";

    const btn = document.createElement("button");
    btn.textContent = "Détails";
    btn.onclick = () => {
      window.location.href = "task-detail.html?id=" + task.id;
    };

    li.appendChild(span);
    li.appendChild(btn);
    taskList.appendChild(li);
  });
}

document.getElementById("add-task-btn").onclick = async () => {
  const input = document.getElementById("new-task-input");
  const text = input.value.trim();

  if (!text) {
    errorMsg.textContent = "Veuillez écrire une tâche.";
    return;
  }

  errorMsg.textContent = "";

  // 🚀 On ajoute avec POST (c'est la bonne méthode)
  const res = await fetch("http://localhost:3000/todos", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      text,
      is_complete: false,
      created_at: new Date().toISOString()
    })
  });

  if (!res.ok) {
    errorMsg.textContent = "Erreur lors de l'ajout de la tâche.";
    return;
  }

  input.value = "";
  successMsg.textContent = "Tâche ajoutée ✅";
  setTimeout(() => successMsg.textContent = "", 2000);

  loadTasks();
};

loadTasks();
