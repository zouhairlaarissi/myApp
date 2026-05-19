const taskList = document.getElementById('taskList');
const taskInput = document.getElementById('taskInput');

// Charger toutes les tâches au démarrage
async function loadTasks() {
    taskList.innerHTML = ''; // Vide la liste à l'écran
    try {
        const res = await fetch('/api/tasks');
        const tasks = await res.json();
        
        tasks.forEach(task => {
            const li = document.createElement('li');
            li.textContent = task.title;
            taskList.appendChild(li);
        });
    } catch (err) {
        console.error('Erreur de chargement :', err);
    }
}

// Ajouter une nouvelle tâche
async function addTask() {
    const title = taskInput.value.trim();
    if (!title) return; // Évite d'envoyer du texte vide

    try {
        await fetch('/api/tasks', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ title })
        });

        taskInput.value = ''; // Vide le champ de saisie
        loadTasks(); // Recharge la liste
    } catch (err) {
        console.error('Erreur d\'ajout :', err);
    }
}

// Lancer le premier chargement dès l'ouverture de la page
loadTasks();
