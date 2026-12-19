// ============================================================
//  TP DOM – To-Do List
//  Modifie UNIQUEMENT ce fichier. index.html et style.css sont fournis.
//  Fais les étapes dans l'ordre et teste dans le navigateur après chacune.
//  Garde la console (F12) ouverte !
//
//  Légende :  FOURNI = donné, lis-le et comprends-le
//             TODO   = à toi de jouer
// ============================================================

const STORAGE_KEY = "todos";


// ---------- Étape 1 : Sélectionner les éléments (FOURNI – exemple) ----------
// getElementById retourne l'élément qui a cet id, ou null s'il n'existe pas.
const form = document.getElementById("todo-form");
const input = document.getElementById("todo-input");
const errorMessage = document.getElementById("error-message");
const list = document.getElementById("todo-list");
const counter = document.getElementById("counter");
const clearBtn = document.getElementById("clear-completed");
// Vérification rapide : décommente pour t'assurer qu'aucun n'est null.
// console.log(form, input, errorMessage, list, counter, clearBtn);


// ---------- Étape 2 : Fonctions de validation (FOURNI – exemple) ----------
// Elles montrent comment modifier un texte, l'attribut `hidden` et une classe CSS.
function showError(message) {
  errorMessage.textContent = message;
  errorMessage.hidden = false;
  input.classList.add("invalid");
}

function hideError() {
  errorMessage.textContent = "";
  errorMessage.hidden = true;
  input.classList.remove("invalid");
}


// ---------- Étape 3 : Construire une tâche (À MOITIÉ FAIT) ----------
// ---------- Étape 3 : Construire une tâche (À MOITIÉ FAIT) ----------
function createTodoItem(text, completed = false) {
  const li = document.createElement("li");
  if (completed) {
    li.classList.add("completed");
  }

  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  checkbox.checked = completed;

  const span = document.createElement("span");
  span.className = "todo-text";
  span.textContent = text;

  const deleteBtn = document.createElement("button");
  deleteBtn.className = "delete-btn";
  deleteBtn.type = "button";
  deleteBtn.textContent = "✕";

  li.append(checkbox, span, deleteBtn);

  return li;
}


// ---------- Étape 4 : Gérer la soumission du formulaire (structure fournie) ----------
form.addEventListener("submit", (event) => {
  event.preventDefault();

  const text = input.value.trim();

  if (text === "") {
    showError("Veuillez saisir une tâche.");
    return;
  }

  hideError();
  const item = createTodoItem(text, false);
  list.appendChild(item);

  input.value = "";
  input.focus();

  updateCounter();
  saveTodos();
});


// ---------- Étape 5 : Terminer / supprimer une tâche (structure fournie) ----------
// Délégation d'événements : UN SEUL écouteur sur la liste au lieu d'un par <li>.
// event.target est l'élément sur lequel on a réellement cliqué.

list.addEventListener("click", (event) => {
  if (event.target.classList.contains("delete-btn")) {
    event.target.closest("li").remove();
    updateCounter();
    saveTodos();
  }
});

list.addEventListener("change", (event) => {
  if (event.target.type === "checkbox") {
    const li = event.target.closest("li");
    li.classList.toggle("completed", event.target.checked);
    updateCounter();
    saveTodos();
  }
});


// ---------- Étape 6 : Le compteur (À MOITIÉ FAIT) ----------
// Doit afficher par exemple "3 tâches restantes", "1 tâche restante", "0 tâche restante".
function updateCounter() {
  // Nombre de tâches NON terminées :
  const remaining = list.querySelectorAll("li:not(.completed)").length;
  const label = remaining <= 1 ? "tâche restante" : "tâches restantes";
  counter.textContent = `${remaining} ${label}`;
}


// ---------- Étape 7 : Supprimer les tâches terminées (structure fournie) ----------
clearBtn.addEventListener("click", () => {
  list.querySelectorAll("li.completed").forEach((li) => li.remove());
  updateCounter();
  saveTodos();
});


// ---------- Étape 8 : localStorage (OBLIGATOIRE) ----------
// localStorage ne stocke que du texte, donc on convertit avec JSON :
//   JSON.stringify(tableau)  ->  texte      (pour sauvegarder)
//   JSON.parse(texte)        ->  tableau    (pour charger)
// Vérifie le résultat dans DevTools > Application > Local Storage.

function saveTodos() {
  const todos = [];

  list.querySelectorAll("li").forEach((li) => {
    const text = li.querySelector(".todo-text").textContent;
    const completed = li.classList.contains("completed");
    todos.push({ text, completed });
  });

  localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
}

function loadTodos() {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (raw === null) return;

  try {
    const todos = JSON.parse(raw);
    if (!Array.isArray(todos)) return;

    todos.forEach((todo) => {
      if (todo && typeof todo.text === "string") {
        list.appendChild(createTodoItem(todo.text, Boolean(todo.completed)));
      }
    });
  } catch (error) {
    console.error("Failed to parse saved todos:", error);
    localStorage.removeItem(STORAGE_KEY);
  }
}


// ---------- Étape 9 (Bonus) ----------
// a) Double-clic sur le texte d'une tâche pour la modifier (et sauvegarder le changement).
// b) Boutons de filtre "Toutes / Actives / Terminées".
// c) Un bouton pour tout cocher / tout décocher.


// ---------- Démarrage (FOURNI) ----------
loadTodos();
updateCounter();