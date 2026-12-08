export { getGoals, createGoal, updateGoal, deleteGoal }

const envArgs = import.meta.env;
const path = envArgs.VITE_ENV === "PRODUCTION" ?  envArgs.VITE_URL_PROD : envArgs.VITE_URL_LOCAL;

function getGoals(userId) {
    return fetch(`${path}/financewise/users/${userId}/goals`, {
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

function createGoal(goal) {
    return () => fetch(`${path}/financewise/users/${localStorage.getItem("IDUSER")}/goals`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${localStorage.getItem("TOKEN")}`
        },
        body: JSON.stringify(goal)
    })
    .then(response => {
        if (!response.ok) {
            throw new Error(`HTTP error : status: ${response.status}`);
        }
        return response.json();
    }).catch(error => {
        return { error: error.message,
            id: goal.id,
            realStatus: 'REJECTED'
        };
    });
}

function updateGoal(goal) {
    return () => fetch(`${path}/financewise/users/${localStorage.getItem("IDUSER")}/goals/${goal.id}`, {
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${localStorage.getItem("TOKEN")}`
        },
        body: JSON.stringify(goal),
    }).then(response => {
        if (!response.ok) {
            throw new Error(`HTTP error : status: ${response.status}`);
        }
        return response.json();
    }).catch(error => {
        return { error: error.message,
            id: goal.id,
            realStatus: 'REJECTED'
        };
    });
}

function deleteGoal(goal) {
    return () => fetch(`${path}/financewise/users/${localStorage.getItem("IDUSER")}/goals/${goal.id}`, {
        method: 'DELETE',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${localStorage.getItem("TOKEN")}`
        }
    }).then(response => {
        if (!response.ok) {
            throw new Error(`HTTP error : status: ${response.status}`);
        }
        return response.json();
    }).catch(error => {
        return { error: error.message,
            id: goal.id,
            realStatus: 'REJECTED'
        };
    });
}