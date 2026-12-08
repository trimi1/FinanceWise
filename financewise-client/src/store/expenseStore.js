export { getExpense, createExpense, updateExpense, deleteExpense }

const envArgs = import.meta.env;
const path = envArgs.VITE_ENV === "PRODUCTION" ?  envArgs.VITE_URL_PROD : envArgs.VITE_URL_LOCAL;

function getExpense(userId) {
    return fetch(`${path}/financewise/users/${userId}/expenses`, {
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

function createExpense(userId, expense) {
    return () => fetch(`${path}/financewise/users/${userId}/expenses`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${localStorage.getItem("TOKEN")}`
        },
        body: JSON.stringify(expense)
    })
    .then(response => {
        if (!response.ok) {
            throw new Error(`HTTP error : status: ${response.status}`);
        }
        return response.json();
    }).catch(error => {
        return { error: error.message,
            id: expense.id,
            realStatus: 'REJECTED'
        };
    });
}

function updateExpense(userId, expense) {
    return () => fetch(`${path}/financewise/users/${userId}/expenses/${expense.id}`, {
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${localStorage.getItem("TOKEN")}`
        },
        body: JSON.stringify(expense)
    })
    .then(response => {
        if (!response.ok) {
            throw new Error(`HTTP error : status: ${response.status}`);
        }
        return response.json();
    }).catch(error => {
        return { error: error.message,
            id: expense.id,
            realStatus: 'REJECTED'
        };
    });
}

function deleteExpense(userId, expense) {
    return () => fetch(`${path}/financewise/users/${userId}/expenses/${expense.id}`, {
        method: 'DELETE',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${localStorage.getItem("TOKEN")}`
        },
        body: JSON.stringify(expense)
    })
    .then(response => {
        if (!response.ok) {
            throw new Error(`HTTP error : status: ${response.status}`);
        }
        return response.json();
    }).catch(error => {
        return { error: error.message,
            id: expense.id,
            realStatus: 'REJECTED'
        };
    });
}