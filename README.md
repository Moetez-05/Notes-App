# NotesApp
## 📖 Description
Notes App est une application web de gestion de notes permettant aux utilisateurs de :
- créer des notes
- modifier des notes
- supprimer des notes
- filtrer les notes par priorité
Le projet est développé avec :
- Backend : Laravel (API REST + Sanctum)
- Frontend : React.js
- Base de données : MySQL
---

## Fonctionnalités

### Authentification
- Inscription utilisateur
- Connexion utilisateur
- Déconnexion sécurisée (token Sanctum)
### Gestion des notes
- Ajouter une note
- Modifier une note
- Supprimer une note
- Filtrer par priorité (Basse / Moyenne / Haute)
## Architecture du projet


Web Project/
│
├── backend/ (Laravel API)
├── frontend/ (React App)
└── README.md

## Installation du projet

# 1️ Cloner le projet

git clone https://github.com/TON_USERNAME/Notes-App.git

cd Notes-App
# 2️ Backend (Laravel)

cd backend
composer install
cp .env.example .env
php artisan key:generate
###  Configurer la base de données dans .env :
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=webProject
DB_USERNAME=root
DB_PASSWORD=your_password
### ▶ Lancer les migrations :
php artisan migrate
### ▶ Lancer le serveur :
php artisan serve
Backend tourne sur :

http://localhost:8000


---

# 3️⃣ Frontend (React)


cd frontend
npm install
npm start


Frontend tourne sur :

http://localhost:3000

##  .env.example

Le projet contient un fichier `.env.example` qui permet de configurer l’environnement sans exposer les données sensibles.

---

##  API Endpoints

### Auth
- POST /api/register
- POST /api/login
- POST /api/logout

### Notes
- GET /api/notes
- POST /api/notes
- PUT /api/notes/{id}
- DELETE /api/notes/{id}

---

## 🛠️ Outils utilisés

- Laravel 10+
- React.js
- Axios
- Laravel Sanctum
- MySQL
- Git & GitHub

## Remarque

- node_modules n’est pas inclus (normal)
- .env est exclu pour des raisons de sécurité