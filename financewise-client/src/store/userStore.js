export { logout , getUser, changeCode, loginUser, registerUser, getUserStat }

const envArgs = import.meta.env;
const path = envArgs.VITE_ENV === "PRODUCTION" ?  envArgs.VITE_URL_PROD : envArgs.VITE_URL_LOCAL;

function logout() {
    fetch(`${path}/financewise/users/${localStorage.getItem("IDUSER")}/logout`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${localStorage.getItem("TOKEN")}`
        }
    });
    localStorage.removeItem("IDUSER");
    localStorage.removeItem("TOKEN");
}

function getUser() {
    return fetch(`${path}/financewise/users/${localStorage.getItem("IDUSER")}?fields=firstName,lastName,email,code,id`, {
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

function getUserStat(userId, devise) {
    return fetch(`${path}/financewise/users/${userId}/stat/${devise}`, {
        method: 'GET',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${localStorage.getItem("TOKEN")}`
        }
    })
    .then(response => {
        if (!response.ok) {
            console.log('Erreur HTTP POST : ' + response.status + ' Message : ' + response.message);
            throw new Error('Pas de réponse serveur');
        }
        return response.json();
    })
}

function changeCode() {
    return fetch(`${path}/financewise/users/${localStorage.getItem("IDUSER")}`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${localStorage.getItem("TOKEN")}`
        }
    })
}

function loginUser(email, password) {
    return fetch(`${path}/financewise/auth/authenticate`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json'},
        body: JSON.stringify({ email, password }),
    })
    .then((response) => {
        if (!response.ok) {
            console.log('Erreur HTTP POST : ' + response.status)
            if (response.status === 403 || response.status === 404) {
                throw new Error("Erreur : client");
            }
            throw new Error('Erreur HTTP POST : ' + response.status + ' Message : ' + response.message);
        }
        return response.json();
    })
}

function registerUser(firstName, lastName, email, password) {
    return fetch(`${path}/financewise/auth/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            firstName: firstName,
            lastName: lastName,
            email: email,
            password: password,
        })
    });
}