export { getInvestments }

const envArgs = import.meta.env;
const path = envArgs.VITE_ENV === "PRODUCTION" ?  envArgs.VITE_URL_PROD : envArgs.VITE_URL_LOCAL;

function getInvestments(url) {
    url = path + url;
    return fetch(url, {
        method: 'GET',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${localStorage.getItem("TOKEN")}`
        }
    })
        .then(response => {
            if (!response.ok) {
                throw new Error('Pas de réponse serveur');
            }
            return response.json();
        })
}