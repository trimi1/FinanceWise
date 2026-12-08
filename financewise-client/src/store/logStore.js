export { getLogsPaginated, getUserLogs }

const envArgs = import.meta.env;
const path = envArgs.VITE_ENV === "PRODUCTION" ?  envArgs.VITE_URL_PROD : envArgs.VITE_URL_LOCAL;

function getLogsPaginated(page, size) {
    return fetch(`${path}/financewise/logs?page=${page}&size=${size}`,
        {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${localStorage.getItem("TOKEN")}`
            }
        })
        .then(response => {
            if (!response.ok) {
                throw new Error(`Erreur ${response.status}: ${response.statusText}`);
            }
            return response.json();
        });
}

function getUserLogs(page, size, email) {
    return fetch(`${path}/financewise/users/${email}/logs?page=${page}&size=${size}`,
        {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${localStorage.getItem("TOKEN")}`
            }
        })
        .then(response => {
            if (!response.ok) {
                if (response.status === 404) {
                    throw new Error("Utilisateur non trouvé. Vérifiez l'adresse email.");
                } else {
                    throw new Error(`Erreur ${response.status}: ${response.statusText}`);
                }
            }
            return response.json();
        });
}

