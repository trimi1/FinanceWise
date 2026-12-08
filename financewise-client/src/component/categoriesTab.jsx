import React, { useState } from "react";

function CategoriesTable({ categories, editMode, onInputChange, onAddCategory, onCancelOrDelete, devises, addedCategories, updatedCategories, deletedCategories, edition }) {
    const [sortConfig, setSortConfig] = useState({ key: null, direction: "ascending" });

    const handleSort = (key) => {
        let direction = "ascending";
        if (sortConfig.key === key && sortConfig.direction === "ascending") {
            direction = "descending";
        }
        setSortConfig({ key, direction });
    };

    const sortedCategories = React.useMemo(() => {
        if (!sortConfig.key) return categories;
        return [...categories].sort((a, b) => {
            if (a[sortConfig.key] < b[sortConfig.key]) return sortConfig.direction === "ascending" ? -1 : 1;
            if (a[sortConfig.key] > b[sortConfig.key]) return sortConfig.direction === "ascending" ? 1 : -1;
            return 0;
        });
    }, [categories, sortConfig]);

    return (
        <table>
            <thead>
            <tr>
                <th onClick={() => handleSort("name")}>Nom</th>
                <th onClick={() => handleSort("maximumAmount")}>Montant Max</th>
                <th onClick={() => handleSort("currency")}>Devise</th>
                <th id="action-column" className={`text-center ${editMode ? "" : "width2 hidden"}`}>
                    <i className='bx bx-plus-circle text-green' onClick={onAddCategory}></i>
                </th>
            </tr>
            </thead>
            <tbody>
            {sortedCategories.map((category, index) => (
                <tr key={index} className={`${edition.current.hasElement(deletedCategories, category.id) ? "border-bottom-red text-red" : ""} ${edition.current.hasElement(addedCategories, category.id) ? "border-bottom-green" : ""} ${edition.current.hasElement(updatedCategories, category.id) ? "border-bottom-blue" : ""}`}>
                    <td data-label="Nom">
                        {editMode && !edition.current.hasElement(deletedCategories, category.id) ? (
                            <input
                                type="text"
                                value={category.name}
                                onChange={(e) => onInputChange(e, category, "name")}
                            />
                        ) : (
                            category.name
                        )}
                    </td>
                    <td data-label="Montant Max">
                        {editMode && !edition.current.hasElement(deletedCategories, category.id) ? (
                            <input
                                type="number"
                                min={0}
                                value={category.maximumAmount || 0}
                                onChange={(e) => onInputChange(e, category, "maximumAmount")}
                            />
                        ) : (
                            category.maximumAmount || "Montant non défini"
                        )}
                    </td>
                    <td data-label="Devise">
                        {editMode && !edition.current.hasElement(deletedCategories, category.id) ? (
                            <select
                                value={category.currency || ""}
                                onChange={(e) => onInputChange(e, category, "currency")}
                            >
                                {devises.map((devise, index) => (
                                    <option key={index} value={devise.name}>{devise.name}</option>
                                ))}
                            </select>
                        ) : (
                            category.currency
                        )}
                    </td>
                    <td key={category.id}
                        className={`width2 text-center ${editMode ? "" : "hidden"}`}
                        onClick={() => onCancelOrDelete(category)}>
                        {
                            edition.current.hasElement(addedCategories, category.id) ||
                            edition.current.hasElement(updatedCategories, category.id) ||
                            edition.current.hasElement(deletedCategories, category.id) ?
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

export default CategoriesTable;
