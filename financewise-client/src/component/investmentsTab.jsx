import React, { useState } from "react";

function InvestmentsTable({ filteredView }) {
    const [sortConfig, setSortConfig] = useState({ key: null, direction: "ascending" });

    const handleSort = (key) => {
        let direction = "ascending";
        if (sortConfig.key === key && sortConfig.direction === "ascending") {
            direction = "descending";
        }
        setSortConfig({ key, direction });
    };

    const sortedFilteredView = React.useMemo(() => {
        if (!sortConfig.key) return filteredView;
        return [...filteredView].sort((a, b) => {
            const valA = a.props.children.find(td => td.props["data-label"] === sortConfig.key)?.props.children;
            const valB = b.props.children.find(td => td.props["data-label"] === sortConfig.key)?.props.children;
            if (valA < valB) return sortConfig.direction === "ascending" ? -1 : 1;
            if (valA > valB) return sortConfig.direction === "ascending" ? 1 : -1;
            return 0;
        });
    }, [filteredView, sortConfig]);

    return (
        <div id="container-table">
            <table>
                <thead>
                <tr>
                    <th onClick={() => handleSort("Nom")}>Nom</th>
                    <th onClick={() => handleSort("Avancement")}>Avancement</th>
                    <th onClick={() => handleSort("Date limite")}>Date limite</th>
                    <th onClick={() => handleSort("Type")}>Type</th>
                </tr>
                </thead>
                <tbody>
                {sortedFilteredView}
                </tbody>
            </table>
        </div>
    );
}

export default InvestmentsTable;
