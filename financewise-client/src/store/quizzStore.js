import QuizzResultDTO from '/src/dto/quizzResultDTO.js';

const envArgs = import.meta.env;
const path = envArgs.VITE_ENV === "PRODUCTION" ?  envArgs.VITE_URL_PROD : envArgs.VITE_URL_LOCAL;

export { getAllQuizz, getQuizzById, getBestScoresOfUser, saveResult}
function getAllQuizz() {
    return fetch(`${path}/financewise/quizzes`, {
        method: 'GET',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${localStorage.getItem("TOKEN")}`
        }
    }).then(response => response.json());
}

function getQuizzById(id) {
    return fetch(`${path}/financewise/quizzes/${id}`, {
        method: 'GET',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${localStorage.getItem("TOKEN")}`
        }
    }).then(response => response.json());
}

function getBestScoresOfUser() {
    return fetch(`${path}/financewise/users/${localStorage.getItem("IDUSER")}/quizzes`, {
        method: 'GET',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${localStorage.getItem("TOKEN")}`
        }
    }).then(response => response.json());
}

function saveResult(id, score) {
    return fetch(`${path}/financewise/users/${localStorage.getItem("IDUSER")}/quizzes`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${localStorage.getItem("TOKEN")}`
        },
        body: JSON.stringify(new QuizzResultDTO({idQuizz: id, idUser: localStorage.getItem("IDUSER"), score: score}))
    }).then(response => response.json());
}