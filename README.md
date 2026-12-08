# FinanceWise

Application web de gestion financière personnelle destinée aux étudiants (projet HELMo), composée d'une API REST **Spring Boot** (`financewise-api`) et d'une interface **React + Vite** (`financewise-client`).

---

## Structure du dépôt

```text
FinanceWise/
├── financewise-api/       # Backend REST (Java 17, Spring Boot 3.3.4, Gradle, SQL Server)
└── financewise-client/    # Frontend SPA (React 18, Vite 5, Chart.js, Axios, Nginx)
```

---

## Fonctionnalités principales

- **Authentification & sécurité** : inscription, connexion et protection des routes via JWT (`Spring Security`, `jjwt`) et contrôle d'accès par rôle (`Admin`, utilisateur standard).
- **Tableau de bord & statistiques** : vue synthétique de l'état financier et graphiques interactifs (`Chart.js` / `react-chartjs-2`) avec conversion multi-devises.
- **Dépenses & catégories** : gestion complète (CRUD) des dépenses et catégories personnalisées, avec tri dans les tableaux.
- **Objectifs financiers, économies & investissements** : création et suivi d'objectifs avec dates limites et suivi de progression des dépenses liées aux catégories *Économie* et *Investissement*.
- **Conseiller IA (Chatbot)** : assistant financier intégré via **Spring AI** (`ChatClient` compatible OpenAI API) avec rendu Markdown côté client.
- **Quiz & ressources éducatives** : quiz sur la finance personnelle avec suivi des tentatives et ressources pédagogiques associées.
- **Amis & permissions partagées** : ajout d'amis, gestion des permissions d'accès et mode édition collaboratif sur les dépenses.
- **Journalisation (Logs)** : suivi des actions consultable par les administrateurs (`/log`).

---

## Stack technique

### Backend (`financewise-api`)
- **Langage & Framework** : Java 17, Spring Boot 3.3.4, Gradle
- **Sécurité** : Spring Security, JWT (`io.jsonwebtoken:jjwt-*`)
- **Persistance** : Spring Data JPA, Microsoft SQL Server (`mssql-jdbc`)
- **IA** : Spring AI OpenAI Starter (`1.0.0-M3`)
- **Tests & Logs** : JUnit 5, Spring Security Test, Apache Derby (tests), Log4j 2
- **Déploiement** : Docker (`openjdk:17-jdk-alpine`), HTTPS sur le port `8443`

### Frontend (`financewise-client`)
- **Framework & Build** : React 18.3, Vite 5.4
- **Routing & État** : `react-router-dom` 6, `rxjs` (stores observables)
- **Réseau & Visualisation** : `axios`, `chart.js`, `react-chartjs-2`, `react-markdown`, `jwt-decode`
- **Déploiement** : Docker multi-stage (`node:20-alpine` → `nginx:alpine`), ports `80` / `443`

---

## Démarrage rapide en local

### 1. Backend (`financewise-api`)

Prérequis : **Java 17+** (ou Docker) et accès à une instance SQL Server.

1. Configurer les propriétés dans `financewise-api/api/src/main/resources/application.properties` (base de données, certificat SSL `.p12`) et `application-local.properties` (`AI_API_KEY`, `AI_API_BASE_URL`, `AI_API_MODEL`).
2. Lancer l'API avec Gradle (le profil `local` est activé par défaut dans `bootRun`) :

```bash
cd financewise-api/api
./gradlew bootRun
```

> Sous Windows PowerShell : `.\gradlew.bat bootRun`. L'API écoute en HTTPS sur le port **`8443`**.

Avec Docker :

```bash
cd financewise-api
docker build -t financewise-api .
docker run -p 8443:8443 financewise-api
```

---

### 2. Frontend (`financewise-client`)

Prérequis : **Node.js 20+** (ou Docker).

1. Vérifier la configuration dans `financewise-client/.env` :
   - `VITE_ENV` : `DEVLOPPEMENT` (certificats `certs/localhost*.pem`, hôte `localhost`) ou `PRODUCTION` (certificats `certs/fullchain.pem` / `certs/privkey.pem`, hôte `0.0.0.0`)
   - `VITE_URL_LOCAL` : URL locale de l'API (ex. `https://localhost:8443`)
   - `VITE_URL_PROD` : URL de production de l'API
2. Installer les dépendances et lancer le serveur de développement Vite :

```bash
cd financewise-client
npm install
npm run dev
```

Le client démarre en HTTPS sur **`https://localhost:3536`**.

Autres scripts disponibles dans `financewise-client/package.json` :
- `npm run build` : build de production dans `dist/`
- `npm run lint` : vérification ESLint
- `npm run preview` : prévisualisation du build

Avec Docker Compose :

```bash
cd financewise-client
docker compose up --build
```

---

## Aperçu des routes & endpoints

### Routes Frontend (`financewise-client`)

| Route | Accès | Description |
| :--- | :--- | :--- |
| `/` | Public | Connexion / Inscription |
| `/home` | Authentifié | Tableau de bord & statistiques |
| `/depenses/:userId/:edit` | Authentifié | Gestion des dépenses (personnelles ou d'un ami autorisé) |
| `/category` | Authentifié | Gestion des catégories |
| `/goals` | Authentifié | Objectifs financiers |
| `/investments` | Authentifié | Suivi des économies et investissements |
| `/advices` | Authentifié | Chatbot conseiller financier IA |
| `/quizz` | Authentifié | Quiz financiers |
| `/informations` | Authentifié | Ressources & informations |
| `/profil` | Authentifié | Profil utilisateur et gestion des amis |
| `/log` | `Admin` | Consultation des logs |

### Principaux endpoints API (`financewise-api`)

- **Authentification** (`/financewise/auth`) : `POST /register`, `POST /authenticate`
- **Utilisateurs & Statistiques** : `GET|POST /financewise/users/{userId}`, `GET /financewise/users/{userId}/stat/{devise}`, `POST /financewise/users/{userId}/logout`
- **Catégories** : `GET|POST /financewise/users/{userId}/categories`, `PUT|DELETE /financewise/users/{userId}/categories/{categoryId}`
- **Dépenses** : `GET /financewise/expenses`, `GET|POST /financewise/users/{userId}/expenses`, `PUT|DELETE /financewise/users/{impactedUserId}/expenses/{expenseId}`
- **Objectifs** : `GET|POST /financewise/users/{userId}/goals`, `PUT|DELETE /financewise/users/{userId}/goals/{idGoal}`
- **Amis & Permissions** : `GET|POST /financewise/users/{id}/friends`, `PUT /financewise/users/{sendUserId}/friends/{receiveUserId}/permission/{name}`, `DELETE /financewise/users/{id}/friends/{friendId}`
- **Quiz** : `GET /financewise/quizzes`, `GET /financewise/quizzes/{id}`, `GET|POST /financewise/users/{userId}/quizzes`
- **Devises** : `GET /financewise/currencies`
- **Chatbot IA** : `POST /financewise/advices`
- **Logs** : `GET /financewise/logs`, `GET /financewise/users/{userEmail}/logs`
