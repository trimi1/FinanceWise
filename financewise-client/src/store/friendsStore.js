export { getFriends, createFriendLink , changeFriendPermission, removeFriend }

const envArgs = import.meta.env;
const path = envArgs.VITE_ENV === "PRODUCTION" ?  envArgs.VITE_URL_PROD : envArgs.VITE_URL_LOCAL;

function getFriends(id) {
    return fetch(`${path}/financewise/users/${id}/friends`, {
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

function createFriendLink(id, code) {
    return fetch(`${path}/financewise/users/${id}/friends`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${localStorage.getItem("TOKEN")}`
        },
        body: JSON.stringify({code: code})
        });
}

function changeFriendPermission(sendId, receiveId, permission) {
    return fetch(`${path}/financewise/users/${sendId}/friends/${receiveId}/permission/${permission}`, {
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${localStorage.getItem("TOKEN")}`
        }
    })
    .then(response => {
        if (!response.ok) {
            throw new Error("Une erreur s'est produite lors de la mise à jour des permissions.");
        } else {
            return response.json()
        }
    })
}

function removeFriend(sendId, receiveId) {
    return fetch(`${path}/financewise/users/${sendId}/friends/${receiveId}`, {
        method: 'DELETE',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${localStorage.getItem("TOKEN")}`
        }
    })
    .then(response => {
        if (!response.ok) {
            throw new Error("Une erreur s'est produite lors du retrait de vôtre ami.");
        } else {
            return response.json()
        }
    })
}