const express = require('express');
const mongoose = require('mongoose');
const app = express();

app.use(express.json());
app.use(express.static('public')); // Sert les fichiers HTML/CSS/JS

// Connexion à MongoDB (127.0.0.1 est recommandé sur Windows pour Node.js)
const mongoURI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/simple_app';

mongoose.connect(mongoURI)
  .then(() => console.log('Connecté à MongoDB !'))
  .catch(err => console.error('Erreur de connexion MongoDB :', err));

// Modèle de données
const Task = mongoose.model('Task', { title: String });

// Routes de l'API
app.get('/api/tasks', async (req, res) => {
  try {
    const tasks = await Task.find();
    res.json(tasks);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/tasks', async (req, res) => {
  try {
    const newTask = new Task({ title: req.body.title });
    await newTask.save();
    res.status(201).json(newTask);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Écoute sur toutes les interfaces pour Docker plus tard
app.listen(3000, '0.0.0.0', () => console.log('Serveur démarré sur http://localhost:3000'));
