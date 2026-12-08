import React, { useState } from "react";

function GoalsTable({ goals, editMode, onInputChange, onAddGoal, onCancelOrDelete, devises, depenses, formatDate, addedGoals, updatedGoals, deletedGoals, edition }) {
    const [sortConfig, setSortConfig] = useState({ key: null, direction: "ascending" });

    const handleSort = (key) => {
        let direction = "ascending";
        if (sortConfig.key === key && sortConfig.direction === "ascending") {
            direction = "descending";
        }
        setSortConfig({ key, direction });
    };

    const sortedGoals = React.useMemo(() => {
        if (!sortConfig.key) return goals;
        return [...goals].sort((a, b) => {
            if (a[sortConfig.key] < b[sortConfig.key]) return sortConfig.direction === "ascending" ? -1 : 1;
            if (a[sortConfig.key] > b[sortConfig.key]) return sortConfig.direction === "ascending" ? 1 : -1;
            return 0;
        });
    }, [goals, sortConfig]);


    return (
        <table>
            <thead>
            <tr>
                <th onClick={() => handleSort("name")}>Nom</th>
                <th onClick={() => handleSort("amount")}>Objectif financier</th>
                <th onClick={() => handleSort("deadline")}>Date limite</th>
                <th onClick={() => handleSort("currency")}>Devise</th>
                <th id="action-column" className={`text-center ${editMode ? "" : "width2 hidden"}`}>
                    <i className='bx bx-plus-circle text-green' onClick={onAddGoal}></i>
                </th>
            </tr>
            </thead>
            <tbody>
            {sortedGoals.map((goal, index) => (
                <tr key={index}className={`${edition.current.hasElement(deletedGoals, goal.id) ? "border-bottom-red text-red" : ""} ${edition.current.hasElement(addedGoals, goal.id) ? "border-bottom-green" : ""} ${edition.current.hasElement(updatedGoals, goal.id) ? "border-bottom-blue" : ""}`}>
                    <td data-label="Nom">
                        {editMode && !edition.current.hasElement(deletedGoals, goal.id) ? (
                            <input
                                type="text"
                                value={goal.name}
                                onChange={(e) => onInputChange(e, goal, "name")}
                            />
                        ) : (
                            goal.name
                        )}
                    </td>
                    <td data-label="Objectif financier">
                        {editMode && !edition.current.hasElement(deletedGoals, goal.id) ? (
                            <input
                                type="number"
                                min={0}
                                value={goal.amount || 0}
                                onChange={(e) => onInputChange(e, goal, "amount")}
                            />
                        ) : (
                            depenses
                                .filter(d => d.goal?.id === goal.id)
                                .reduce((total, depense) => total + depense.amount, 0)
                                .toFixed(2) + " / " + goal.amount + " (" + (
                                depenses.filter(d => d.goal?.id === goal.id).reduce((total, depense) => total + depense.amount, 0) / goal.amount * 100 || 0
                            ).toFixed(2) + "%)"
                        )}
                    </td>
                    <td data-label="Date limite">
                        {editMode && !edition.current.hasElement(deletedGoals, goal.id) ? (
                            <input
                                type="date"
                                value={formatDate(goal).toISOString().substr(0, 10)}
                                onChange={(e) => onInputChange(e, goal, "deadline")}
                            />
                        ) : (
                            new Date(goal.deadline).toLocaleDateString()
                        )}
                    </td>
                    <td data-label="Devise">
                        {editMode && !edition.current.hasElement(deletedGoals, goal.id) ? (
                            <select
                                value={goal.currency || ""}
                                onChange={(e) => onInputChange(e, goal, "currency")}
                            >
                                {devises.map((currency, index) => (
                                    <option key={index} value={currency.name}>{currency.name}</option>
                                ))}
                            </select>
                        ) : (
                            goal.currency
                        )}
                    </td>
                    <td key={goal.id}
                        className={`width2 text-center ${editMode ? "" : "hidden"}`}
                        onClick={() => onCancelOrDelete(goal)}>
                        {
                            edition.current.hasElement(addedGoals, goal.id) ||
                            edition.current.hasElement(updatedGoals, goal.id) ||
                            edition.current.hasElement(deletedGoals, goal.id) ?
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

export default GoalsTable;
