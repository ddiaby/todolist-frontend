const urlParams = new URLSearchParams(window.location.search);
const taskId = urlParams.get("id");

async function loadTask() {
  const res = await fetch("http://localhost:3000/todos");
  const data = await res.json();
  const tasks = data[0]?.todolist || data;

  const task = tasks.find(t => t.id == taskId);

  if (!task) {
    alert("Tâche introuvable");
    window.location.href = "tasks.html";
    return;
  }

  document.getElementById("task-text").textContent = task.text;
  updateStatus(task.is_complete);

  document.getElementById("btn-done").onclick = () => patchStatus(true);
  document.getElementById("btn-todo").onclick = () => patchStatus(false);
  document.getElementById("btn-delete").onclick = () => deleteTask();
}

function updateStatus(done) {
  const badge = document.getElementById("task-status");
  if (done) {
    badge.textContent = "Terminée";
    badge.className = "badge badge-done";
  } else {
    badge.textContent = "À faire";
    badge.className = "badge badge-todo";
  }
}

async function patchStatus(status) {
  // ⚠️ On modifie via PUT /todos/:id
  const res = await fetch(`http://localhost:3000/todos/${taskId}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ is_complete: status })
  });

  if (!res.ok) {
    alert("Erreur lors de la mise à jour.");
    return;
  }

  window.location.href = "tasks.html";
}

async function deleteTask() {
  if (!confirm("Voulez-vous vraiment supprimer cette tâche ?")) return;

  const res = await fetch(`http://localhost:3000/todos/${taskId}`, {
    method: "DELETE"
  });

  if (!res.ok) {
    alert("Erreur lors de la suppression.");
    return;
  }

  window.location.href = "tasks.html";
}

loadTask();
