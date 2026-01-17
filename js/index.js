const form = document.getElementById("form-prenom");
const inputPrenom = document.getElementById("prenom");
const messageErreur = document.getElementById("message-erreur");

form.addEventListener("submit", function (event) {
  event.preventDefault(); // empêche le rechargement de la page

  const prenom = inputPrenom.value.trim();

  if (prenom === "") {
    messageErreur.textContent = "Le prénom est obligatoire.";
    return;
  }

  // Stocker le prénom
  localStorage.setItem("prenom", prenom);

  // Redirection vers la page des tâches
  window.location.href = "tasks.html";
});
