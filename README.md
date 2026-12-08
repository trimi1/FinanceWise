# FinanceWise

**FinanceWise** est une application web dédiée à la **gestion personnelle des finances** et à l'amélioration de la **littératie financière** de ses utilisateurs. Elle permet de suivre ses dépenses quotidiennes, d'établir des budgets mensuels par catégorie, d'analyser ses économies et investissements, d'atteindre ses objectifs financiers et de se former grâce à des ressources éducatives, des simulateurs et des quiz interactifs.

Ce projet a été conçu et développé dans le cadre du cours **Framework Web & Architectures logicielles** (HELMo) selon une architecture **3-tiers** composée d'une API REST **Spring Boot** (`financewise-api`) et d'une interface **React + Vite** (`financewise-client`).

---

## Structure du dépôt

```text
FinanceWise/
├── financewise-api/       # Backend REST (Java 17, Spring Boot 3.3.4, Gradle, SQL Server)
└── financewise-client/    # Frontend SPA (React 18, Vite 5, Chart.js, Axios, Nginx)
```

---

## Architecture (3-tiers)

- **Présentation (UI)** : SPA React + Vite (web & responsive mobile).
- **Logique métier (Backend API REST)** : Java 17 + Spring Boot structuré en couches :
  - *Surface publique* : `app`, `security`, `controller`
  - *Métier interne* : `service`, `tools`, `dto`
  - *Infrastructure* : `infrastructure.model`, `infrastructure.repository`
- **Persistance (Data layer)** : Microsoft SQL Server (données applicatives et logs) et Apache Derby en mémoire pour les tests locaux.

---

## Fonctionnalités principales

- **Authentification & sécurité** : inscription, connexion et protection des routes via JWT (`Spring Security`, `jjwt`) avec gestion de rôles (`User`, `Admin`).
- **Suivi des dépenses & tableau de bord** : enregistrement, catégorisation, filtrage, mode édition (ajout, modification, suppression par lot), tableau de bord synthétique et graphiques en camembert (`Chart.js`) avec support multi-devises.
- **Établissement de budgets & alertes** : définition de budgets mensuels maximum par catégorie et alertes lors de l'approche ou du dépassement d'une limite de budget.
- **Économies & investissements** : suivi des économies et investissements liés aux catégories dédiées, avec consultation des progressions et recommandations.
- **Objectifs financiers** : création et suivi d'objectifs (maison, voiture, fonds d'urgence, etc.) avec montant cible, date limite et recommandations.
- **Conseiller IA (Chatbot)** : conseils personnalisés sur l'épargne et les investissements via **Spring AI** (`ChatClient`).
- **Éducation financière** : bibliothèque de ressources (articles, vidéos, calculateurs/simulateurs financiers) et quiz interactifs pour évaluer ses connaissances.
- **Partage entre amis & permissions** : ajout d'amis via un code secret et gestion des droits d'accès sur ses dépenses (`none`, `read`, `edit`).
- **Journalisation (Logs)** : suivi des actions applicatives consultable par les administrateurs (`/log`).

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

---

## Auteurs

Projet réalisé par :
- **Alexandre Maghe** — Analyste, Développeur full-stack
- **Mirko Manca** — Analyste, Développeur full-stack
- **Leutrim Ahmetaj** — Analyste, Développeur full-stack

