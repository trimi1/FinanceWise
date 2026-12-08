export { getAllCurrency }

const envArgs = import.meta.env;
const path = envArgs.VITE_ENV === "PRODUCTION" ?  envArgs.VITE_URL_PROD : envArgs.VITE_URL_LOCAL;

function getAllCurrency() {
    return fetch(`${path}/financewise/currencies`, {
        method: 'GET',
        headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${localStorage.getItem("TOKEN")}`}
    })
        .then(reponse => reponse.json());

}