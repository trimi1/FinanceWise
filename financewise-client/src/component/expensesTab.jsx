import React, { useState } from 'react';

function DepensesTab({ filtredView, handleInputChanges, formatDate, handleCancelOrDelete, edition, deletedExpenses, updatedExpenses, addedExpenses, currencies, categories, goals, editMode, handleAddDepense, deletedGoals }) {
    const [sortConfig, setSortConfig] = useState({ key: null, direction: 'ascending' });

    function handleSort(key) {
        let direction = 'ascending';
        if (sortConfig.key === key && sortConfig.direction === 'ascending') {
            direction = 'descending';
        }
        setSortConfig({ key, direction });
    }

    const sortedData = React.useMemo(() => {
        if (!sortConfig.key) return filtredView;
        return [...filtredView].sort((a, b) => {
            if (a[sortConfig.key] < b[sortConfig.key]) return sortConfig.direction === 'ascending' ? -1 : 1;
            if (a[sortConfig.key] > b[sortConfig.key]) return sortConfig.direction === 'ascending' ? 1 : -1;
            return 0;
        });
    }, [filtredView, sortConfig]);


    return (
        <table>
            <thead>
            <tr>
                <th onClick={() => handleSort('date')}>Date</th>
                <th onClick={() => handleSort('name')}>Nom</th>
                <th onClick={() => handleSort('amount')}>Montant</th>
                <th onClick={() => handleSort('currency')}>Devise</th>
                <th onClick={() => handleSort('categoryName')}>Catégorie</th>
                <th onClick={() => handleSort('goalName')}>Objectif</th>
                <th id="action-column" className={`text-center head-visible ${editMode ? "" : "width2 hidden"}`}>
                    <i className='bx bx-plus-circle text-green' onClick={handleAddDepense}></i>
                </th>
            </tr>
            </thead>
            <tbody>
            {sortedData.map((depense, index) => (
                <tr key={index} className={`${edition.current.hasElement(deletedExpenses, depense.id) ? "border-bottom-red text-red" : ""} ${edition.current.hasElement(addedExpenses, depense.id) ? "border-bottom-green" : ""} ${edition.current.hasElement(updatedExpenses, depense.id) ? "border-bottom-blue" : ""}`}>
                    <td data-label="Date">
                        {editMode && !edition.current.hasElement(deletedExpenses, depense.id) ? (
                            <input type="date" value={formatDate(depense).toISOString().substr(0, 10)} onChange={(e) => handleInputChanges(e, depense, 'date')} />
                        ) : new Date(depense.date).toLocaleDateString()}
                    </td>
                    <td data-label="Nom">
                        {editMode && !edition.current.hasElement(deletedExpenses, depense.id) ? (
                            <input type="text" value={updatedExpenses.find(d => d.id === depense.id)?.name || depense.name} onChange={(e) => handleInputChanges(e, depense, 'name')} />
                        ) : (depense.name)}
                    </td>
                    <td data-label="Montant">
                        {editMode && !edition.current.hasElement(deletedExpenses, depense.id) ? (
                            <input type="number" min={0} value={updatedExpenses.find(d => d.id === depense.id)?.amount || depense.amount} onChange={(e) => handleInputChanges(e, depense, 'amount')} />
                        ) : (depense.amount)}
                    </td>
                    <td data-label="Devise">
                        {editMode && !edition.current.hasElement(deletedExpenses, depense.id) ? (
                            <select value={updatedExpenses.find(g => g.id === depense.id)?.currency || depense.currency} onChange={(e) => handleInputChanges(e, depense, 'currency')}>
                                {currencies.map((devise, index) => (
                                    <option key={index} value={devise.name}> {devise.name} </option>
                                ))}
                            </select>
                        ) : (depense.currency)}
                    </td>
                    <td data-label="Catégorie">
                        {editMode && !edition.current.hasElement(deletedExpenses, depense.id) ? (
                            <select value={depense.getCategoryId} onChange={(e) => handleInputChanges(e, depense, 'category')}>
                                <option value="null">Catégorie non défini</option>
                                {categories
                                    .filter(category => category.currency === depense.currency)
                                    .map((category, index) => (
                                        <option key={index} value={category.id}>{category.name}</option>
                                    ))}
                            </select>
                        ) : (
                            depense.getCategoryName
                        )}
                    </td>
                    <td data-label="Objectif">
                        {editMode && !edition.current.hasElement(deletedExpenses, depense.id) ? (
                            <select value={depense.getGoalsId} onChange={(e) => handleInputChanges(e, depense, 'goal')}>
                                <option value="null">Objectif non défini</option>
                                {goals
                                    .filter(goal => goal.currency === depense.currency)
                                    .map((goal, index) => (
                                        <option key={index} value={goal.id}>{goal.name}</option>
                                    ))}
                            </select>
                        ) : (
                            depense.getGoalsName
                        )}
                    </td>
                    <td key={depense.id}
                        className={`width2 text-center ${editMode ? "" : "hidden"}`}
                        onClick={() => handleCancelOrDelete(depense)}>
                        {
                            edition.current.hasElement(deletedExpenses, depense.id) ||
                            edition.current.hasElement(updatedExpenses, depense.id) ||
                            edition.current.hasElement(addedExpenses, depense.id) ?
                                <i className='bx bx-undo img-action'></i> :
                                <i className='bx bx-x img-action text-red-light'></i>
                        }
                    </td>
                </tr>
            ))}
            </tbody>
        </table>
    );
}

export default DepensesTab;
