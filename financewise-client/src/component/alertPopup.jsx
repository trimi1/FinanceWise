import React from "react";

function AlertPopup({toggleModal, confirmModal, alert}) {
    return <div className="modal">
        <div className="overlay">
            <div className="modal-content">
                <h2>Alerte de budget</h2>
                <p>
                    <ul>
                        {alert.map(a => (
                            <li>- Attention vous dépasser le montant pour la catégorie : {a.categoryName} !!
                                ({a.depenseTot} à la place de {a.categoryMontant})</li>
                        ))}
                    </ul>
                </p>
                <button onClick={toggleModal}>Annuler</button>
                <button onClick={confirmModal}>Confirmer</button>
            </div>
        </div>
    </div>
}

export default AlertPopup