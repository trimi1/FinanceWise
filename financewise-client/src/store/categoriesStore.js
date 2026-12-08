export { getCategories , saveCategory, updateCategory, deleteCategory}

const envArgs = import.meta.env;
const path = envArgs.VITE_ENV === "PRODUCTION" ?  envArgs.VITE_URL_PROD : envArgs.VITE_URL_LOCAL;

function getCategories(id) {
    return fetch(`${path}/financewise/users/${localStorage.getItem("IDUSER")}/categories`,
        {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${localStorage.getItem("TOKEN")}`
            }
        })
        .then(response => {
            if (!response.ok) {
                throw new Error(`HTTP error : status: ${response.status}`);
            }
            return response.json();
        });
}

function saveCategory(category) {
    return () => fetch(`${path}/financewise/users/${localStorage.getItem("IDUSER")}/categories`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${localStorage.getItem("TOKEN")}`
        },
        body: JSON.stringify(category)
    })
    .then(response => {
        if (!response.ok) {
            throw new Error(`HTTP error : status: ${response.status}`);
        }
        return response.json();
    }).catch(error => {
        return { error: error.message,
            id: category.id,
            realStatus: 'REJECTED'
        };
    });
}

function updateCategory(category) {
    return () => fetch(`${path}/financewise/users/${localStorage.getItem("IDUSER")}/categories/${category.id}`, {
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${localStorage.getItem("TOKEN")}`
        },
        body: JSON.stringify(category)
    })
    .then(response => {
        if (!response.ok) {
            throw new Error(`HTTP error : status: ${response.status}`);
        }
        return response.json();
    }).catch(error => {
        return { error: error.message,
            id: category.id,
            realStatus: 'REJECTED'
        };
    });
}

function deleteCategory(category) {
    return () => fetch(`${path}/financewise/users/${localStorage.getItem("IDUSER")}/categories/${category.id}`, {
        method: 'DELETE',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${localStorage.getItem("TOKEN")}`
        }
    })
    .then(response => {
        if (!response.ok) {
            throw new Error(`HTTP error : status: ${response.status}`);
        }
        return response.json();
    }).catch(error => {
        return { error: error.message,
            id: category.id,
            realStatus: 'REJECTED'
        };
    });
}