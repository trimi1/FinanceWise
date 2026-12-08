import React, {useEffect, useState} from 'react';
import DepenseDTO from "../dto/depenseDTO.js";
import {getInvestments} from "../store/investmentsStore.js";
import InvestmentsTab from "./investmentsTab.jsx";
import { useObservableState } from "../store/observableStore.jsx";

function Investments() {
    const [filtredView, setFiltredView] = useState([]);
    const [selectedCategory, setSelectedCategory] = useState("");
    const [expensesDefaultByUsers, setExpensesByUsers] = useState([])
    const [SearchedUser, setSearchedUser] = useState("")
    const [userLastName, setUserLastName] = useState("")
    const [userFirstName, setUserFirstName] = useState("")
    const [selectedValue, setSelectedValue] = useState("")
    const [isSectionHidden, setSectionHidden] = useState(false);
    
    let isHidden = useObservableState((state) => state.isSectionHidden);
    const urlForMainUser = `/financewise/users/${localStorage.getItem("IDUSER")}/expenses?category=Economie&category=Investissement`;
    const urlForSearchedUser = `/financewise/expenses?category=Economie&category=Investissement&lastName=${userLastName}&firstName=${userFirstName}`;
    const urlForAllUser = `/financewise/expenses?category=Economie&category=Investissement`;

    useEffect(() =>
    {
        if(isHidden === true) {
            setSectionHidden(true);
        }

        if(isHidden === false) {
            setSectionHidden(false);
        }
    });

    function getInvestmentAndEconomieByUrl(url) {
        getInvestments(url)
        .then(array => {
            let expenses = array.map(depense => new DepenseDTO(depense));
            const rowsBlue = [];
            const rowsGreen = [];
            let i = 0;
            let expensesByUsers = new Map()
            for(let expense of expenses) {
                if(!expensesByUsers.has(expense.idUser)) {
                    expensesByUsers.set(expense.idUser, [new Map(), new Map()])
                }

                let expensesI = expensesByUsers.get(expense.idUser)[0];
                let expensesE = expensesByUsers.get(expense.idUser)[1];

                let categoryName = expense.category.name;
                if(categoryName === "Economie") {
                    let goalsName = expense.goal === null ? "Economie de base" : expense.goal.name;
                    expensesE.has(goalsName) ? expensesE.set(goalsName, [...expensesE.get(goalsName), expense]) : expensesE.set(goalsName, [expense]);
                }
    
                if(categoryName === "Investissement") {
                    let goalsName = expense.goal === null ? "Investissement de base" : expense.goal.name;
                    expensesI.has(goalsName) ? expensesI.set(goalsName, [...expensesI.get(goalsName), expense]) : expensesI.set(goalsName, [expense]);
                }
            }

            expensesByUsers.forEach((expensesUsers, userId) => {
                expensesUsers.forEach(expenses => {
                    let orderedExpenses = Array.from(expenses.keys()).sort(([keyA], [keyB]) => {
                        return keyA.localeCompare(keyB);
                    });

                    for (let key of orderedExpenses) {
                        let value = expenses.get(key);
                        let expense = value[0];
                        i++;
                        
                        let row = (
                            <tr key={`${userId}-${key}-${i}`} className={expense.category.name === "Investissement" ? "text-salmon" : "text-green"}>
                                <td data-label="Nom">{key}</td>
                                <td data-label="Avancement">{sumDepensesByCategory(value)} / {expense.goal !== null ? expense.goal.amount : "0"}</td>
                                <td data-label="Date limite">
                                    {
                                        expense.goal === null ? "Aucune date limite" :
                                        new Date(expense.goal.deadline).toLocaleDateString()
                                    }
                                </td>
                                <td data-label="Type">{expense.category.name}</td>
                            </tr>
                        );

                        if (expense.category.name === "Investissement") {
                            rowsBlue.push(row);
                        } else {
                            rowsGreen.push(row);
                        }
                    }
                });
            });

            rowsBlue.sort((a, b) => {
                const nameA = a.props.children[0].props.children;
                const nameB = b.props.children[0].props.children;
                return nameA.localeCompare(nameB);
            });

            rowsGreen.sort((a, b) => {
                const nameA = a.props.children[0].props.children;
                const nameB = b.props.children[0].props.children;
                return nameA.localeCompare(nameB);
            });
            setExpensesByUsers([...rowsBlue, ...rowsGreen])
            setFiltredView([...rowsBlue, ...rowsGreen]);
        });
    }

    useEffect(() => {
        getInvestmentAndEconomieByUrl(urlForMainUser)
    }, []);

    function changeByGroupement(event) {
        if(event.target.value === "alone") {
            getInvestmentAndEconomieByUrl(urlForMainUser)
            setSelectedValue("alone");
        }

        if(event.target.value === "all") {
            getInvestmentAndEconomieByUrl(urlForAllUser)
            setSelectedValue("all")
        }
        setSelectedCategory("")
    }

    function searchForUserInvestments() {
        getInvestmentAndEconomieByUrl(urlForSearchedUser)
        setSelectedCategory("")
        setSelectedValue("SPECIAL");
    }

    function changeCategory(event) {
        const newCategory = event.target.value;
        setSelectedCategory(newCategory);
    
        let filteredExpenses = expensesDefaultByUsers;
    
        if (newCategory === "Economie") {
            filteredExpenses = expensesDefaultByUsers.filter(row => row.props.className === "text-green");
        } else if (newCategory === "Investissement") {
            filteredExpenses = expensesDefaultByUsers.filter(row => row.props.className === "text-salmon");
        }
    
        setFiltredView(filteredExpenses);
    }

    function handleSearchedUser(event) {
        setSearchedUser(event.target.value)
    }

    useEffect(() => {
        let fullName = SearchedUser.split(" ");
        setUserLastName(fullName[0] !== undefined ? fullName[0] : "")
        setUserFirstName(fullName[1] !== undefined ? fullName[1] : "")
    });

    function sumDepensesByCategory(depense) {
        return depense.reduce((sum, d) => sum + d.amount, 0).toFixed(2); 
    }

    return (
        <section className={`${isSectionHidden ? "" : "responsive-hidden"}`}>
            <article className="box-parameter bg-blue-heavy">
                <label htmlFor="categorySelect">Filtrer par catégorie :
                    <select id="categorySelect" value={selectedCategory} onChange={(e) => changeCategory(e)} className={"selector"}>
                        <option value="">Toutes les catégories</option>
                        <option value="Investissement">Investissement</option>
                        <option value="Economie">Economie</option>
                    </select>
                </label>
                <label>Filtrer par utilisateurs
                    <select className="selector" value={selectedValue} onChange={(e) => changeByGroupement(e)}>
                        <option value="alone">Mes investissements, économies</option>
                        <option value="all">Investissement, économies des utilisateurs</option>
                        {selectedValue !== "" && (<option value="SPECIAL">Investissement, économies rechercher</option>)}
                    </select>
                </label>
                <label> Recherche une personne : {userLastName} {userFirstName}
                    <div className="is-flex is-flex-direction-row container-reaserch">
                        <input type="text" placeholder="Nom prénom" onChange={(e) => handleSearchedUser(e)}/>
                        <button type="submit" onClick={searchForUserInvestments} className="research-button">
                            Rechercher
                            <i className='bx bx-search-alt-2'></i>
                        </button>
                    </div>
                </label>
            </article>
            <div id="container-table">
                <InvestmentsTab filteredView={filtredView} />
            </div>
        </section>
    );
}

export default Investments;