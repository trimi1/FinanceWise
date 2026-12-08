import React, {useEffect, useState, useRef} from 'react';
import CategoryDTO from "../dto/categoryDTO.js";
import DepenseDTO from "../dto/depenseDTO.js";
import DepenseChart from './expensesChart.jsx';
import GoalsDTO from "../dto/goalsDTO.js";
import AlertDTO from "../dto/alertDTO.js";
import AlertPopup from "./alertPopup.jsx";
import { EditionManager } from '../utils/editionManager.js';
import {Navigate, useLocation, useParams} from "react-router-dom";
import {getCategories} from "../store/categoriesStore.js";
import {getAllCurrency} from "../store/currencyStore.js";
import {getGoals} from "../store/goalStore.js";
import {deleteExpense, createExpense, getExpense, updateExpense} from "../store/expenseStore.js";
import {ButtonCancelChanges, ButtonDeleteChanges, ButtonConfirmChanges} from './buttonEdition.jsx';
import DepensesTab from "./expensesTab.jsx";
import { useObservableState } from "../store/observableStore.jsx";

function Expenses() {
    const { userId } = useParams();
    const { edit } = useParams();

    const [editMode, setEditMode] = useState(false);
    const [expenses, setExpenses] = useState([]);
    const [addedExpenses, setAddedExpenses] = useState([]);
    const [updatedExpenses, setUpdatedExpenses] = useState([]);
    const [deletedExpenses, setDeletedExpenses] = useState([]);
    const [filtredView, setFiltredView] = useState([]);
    const [currencies, setCurrencies] = useState([]);
    const [goals, setGoals] = useState([]);
    const [modal, setModal] = useState(false)
    const [alert, setAlertTab] = useState([])
    const [categories, setCategories] = useState([]);
    const [idCreation, setIdCreation] = useState(-1);
    const [selectedCategory, setSelectedCategory] = useState("");
    const [showChart, setShowChart] = useState(false);
    const [report, setReport] = useState("");
    const [isSectionHidden, setSectionHidden] = useState(false);
    const [isReloaded, setIsReloaded] = useState(true);
    const [duplicatedExpenses , setDuplicateExpenses] = useState(new Map());
    const [isLoading, setIsloading] = useState(false);

    let isHidden = useObservableState((state) => state.isSectionHidden);
    const edition = useRef(new EditionManager());
    const location = useLocation();

    if (!location.state?.accessedFromLink) {
        return <Navigate to="/home" replace />;
    }

    useEffect(() => {
        if(isHidden === true) {
            setSectionHidden(true);
        }

        if(isHidden === false) {
            setSectionHidden(false);
        }

    });


    // Cette méthode permet de prendre en compte les changements effectués dans nos composants.
    useEffect(() => {
        if (addedExpenses) { /* Synchronization */ }
        if (updatedExpenses) { /* synchronization */ }
        if (deletedExpenses) { /* synchronization */ }
        if (filtredView) { /* synchronization */ }
        if (duplicatedExpenses) { /* synchronization */ 
            if(duplicatedExpenses.size > 0) {
                setReport(`Erreur : Les catégories suivantes sont en double : ${Array.from(duplicatedExpenses.values()).map(d => d.name).join(', ')}`);
            } else {
                setReport("");
            }
        }
        if(report) { /* synchronization */ }
        if(isLoading) { /* synchronization */ }
    }, [addedExpenses, updatedExpenses, deletedExpenses, filtredView, duplicatedExpenses, report, isLoading]);

    function changeCategory(event) {
        const categoryName = event.target.value;
        setSelectedCategory(categoryName);
        let filterdAddedExpenses = categoryName === "" ? addedExpenses : addedExpenses.filter(expense => expense.getCategoryName === categoryName);
        let filterUpdatedExpenses = categoryName === "" ? updatedExpenses : updatedExpenses.filter(expense => expense.getCategoryName === categoryName);
        let filterdDeletedExpenses = categoryName === "" ? deletedExpenses : deletedExpenses.filter(depense => depense.getCategoryName=== categoryName);
        let filterExpenses = categoryName === "" ? expenses : expenses.filter(expense => expense.getCategoryName === categoryName);
        filterExpenses = filterExpenses.filter(expense => !filterUpdatedExpenses.some(filtredExpense => filtredExpense.id === expense.id))
        filterExpenses = filterExpenses.filter(expense => !filterdDeletedExpenses.some(filtredExpense => filtredExpense.id === expense.id))
        setFiltredView([...filterExpenses, ...filterdAddedExpenses, ...filterUpdatedExpenses, ...filterdDeletedExpenses]);
    }

    function handleInputChanges(event, expense, field) {
        expense = edition.current.hasElement(updatedExpenses, expense.id) ? new DepenseDTO(updatedExpenses.find(d => d.id === expense.id)) : new DepenseDTO(expense)
        edition.current.updateElement(expense, field, event.target.value, goals, categories);
        if(expenses.some(d => JSON.stringify(d) === JSON.stringify(expense))) {
            if(edition.current.hasElement(updatedExpenses, expense.id)) {
                let result = edition.current.cancelModification(filtredView, updatedExpenses, expense, expenses);
                setUpdatedExpenses(result.elements);
                setFiltredView(result.view);
            }
        } else {
            let result = {elements : [], view : []};
            if(edition.current.hasElement(addedExpenses, expense.id)) {
                result = edition.current.updateElements(filtredView, addedExpenses, expense);
                setAddedExpenses(result.elements);
            } else {
                result = edition.current.updateElements(filtredView, updatedExpenses, expense);
                setUpdatedExpenses(result.elements);
            }

            let isDuplicateByDuplicates = edition.current.isDuplicate([...Array.from(duplicatedExpenses.values())], expense);
            let isDuplicatedByDefault = edition.current.isDuplicate([...expenses], expense);
            let isDuplicateByAdded = edition.current.isInternalDuplicate([...addedExpenses], expense);
            let isDuplicateByUpdated = edition.current.isInternalDuplicate([...updatedExpenses], expense);

            setDuplicateExpenses((prevMap) => {
                let updatedMap = new Map(prevMap);
                if(!isDuplicateByDuplicates) {
                    updatedMap.delete(expense.id);
                }

                if(isDuplicatedByDefault || isDuplicateByAdded || isDuplicateByUpdated) {
                    updatedMap.set(expense.id, expense);
                }
                return updatedMap;
            });

            setFiltredView(result.view);
        }
    }


    function handleEditionMode(event) {
        event.preventDefault();
        setEditMode(!editMode);
        setAddedExpenses([]);
        setUpdatedExpenses([]);
        setDeletedExpenses([]);
        setFiltredView(expenses);
        setShowChart(false);
        setSelectedCategory("");
        setDuplicateExpenses(new Map());
        setReport("");
    }

    function handleKBE(e, action) {
        if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            if(action === 0) {
                handleImageClick();
            }

            if(action === 1) {
                handleEditionMode(e);
            }
        }
    }

    function handleAddDepense() {
        const newExpense = new DepenseDTO({
            id: idCreation,
            name: "Dépense #" + (addedExpenses.length + 1),
            amount: 0.0,
            currency : "Euro",
            date: new Date()
        });

        setAddedExpenses([newExpense, ...addedExpenses]);
        setFiltredView([newExpense, ...filtredView]);
        setIdCreation(idCreation - 1);

        let isDuplicatedByDefault = edition.current.isDuplicate([...expenses], newExpense);
        let isDuplicateByAdded = edition.current.isInternalDuplicate([...addedExpenses], newExpense);
        let isDuplicateByUpdated = edition.current.isInternalDuplicate([...updatedExpenses], newExpense);
        setDuplicateExpenses((prevMap) => {
            let updatedMap = new Map(prevMap);
            if(isDuplicatedByDefault || isDuplicateByAdded || isDuplicateByUpdated) {
                updatedMap.set(newExpense.id, newExpense);
            }
            return updatedMap;
        });
    }

    function handleCancelOrDelete(expense) {
        if(edition.current.hasElement(addedExpenses, expense.id)) {
            let result = edition.current.removeElement(addedExpenses, expense, filtredView);
            setAddedExpenses(result.elements);
            setFiltredView(result.view);
            setDuplicateExpenses((prevMap) => {
                let updatedMap = new Map(prevMap);
                updatedMap.delete(expense.id);
                return updatedMap;
            });
            return;
        }

        if(edition.current.hasElement(updatedExpenses, expense.id)) {
            let result = edition.current.cancelModification(filtredView, updatedExpenses, expense, expenses);
            setUpdatedExpenses(result.elements);
            setFiltredView(result.view);
            return;
        }

        edition.current.hasElement(deletedExpenses, expense.id) ? setDeletedExpenses(deletedExpenses.filter(deletedDepense => deletedDepense.id !== expense.id)) : setDeletedExpenses([...deletedExpenses, expense]);
    }

    function handleCancelChanges() {
        setIsloading(true);
        setAddedExpenses([]);
        setUpdatedExpenses([]);
        setDeletedExpenses([]);
        setFiltredView([...expenses]);
        setDuplicateExpenses(new Map());
        setReport("");
        setIsloading(false);
    }

    function loadData(id) {
        getCategories(id)
        .then(array => {
            const categoriesArray = array.map(category => new CategoryDTO(category));
            setCategories(categoriesArray);
        })
        .catch(error => console.log(error.message));

        getAllCurrency()
        .then(reponse => {
            setCurrencies(reponse)
        })
        .catch(error => console.log(error));

        getGoals(id)
        .then(array => {
            const goals = array.map(goal => new GoalsDTO(goal))
            setGoals(goals)
        })
        .catch(error => console.log(error));

        getExpense(id)
        .then(array => {
            const depensesArray = array.map(depense => new DepenseDTO(depense));
            setExpenses(depensesArray);
            setFiltredView(depensesArray)
        })
        .catch(error => console.log(error));
    }

    useEffect(() => {
        let id = userId === undefined ? localStorage.getItem("IDUSER") : userId;
        loadData(id);

        if(localStorage.getItem("IDUSER") !== userId) {
            setIsReloaded(false)
        }

    }, []);
    
    const handleImageClick = () => {
        setEditMode(false)
        setShowChart(!showChart);
    };

    function formatDate(depense) {
        const date = updatedExpenses.find(g => g.id === depense.id)?.date || depense.date
        return new Date(new Date(date).getTime() - new Date(date).getTimezoneOffset() * 60000)
    }

    function toggleModal() {
        setModal(!modal)
    }

    function confirm() {
        let confirmExpenes = [...addedExpenses, ...updatedExpenses];
        let duplicates = edition.current.findDuplicates([...expenses], [...confirmExpenes]);
        let expensesAddedDefault = [...addedExpenses];
        let expensesUpdatedDefault = [...updatedExpenses];
        if (duplicates.length > 0) {
            setDuplicateExpenses((prevMap) => {
                let updatedMap = new Map(prevMap);
                duplicates.forEach((expense) => {
                    updatedMap.set(expense.id, expense);
                });
                return updatedMap;
            });
       
            expensesAddedDefault = expensesAddedDefault.filter(expense => 
                !duplicates.some(dup => dup.id === expense.id)
            );
            
            expensesUpdatedDefault = expensesUpdatedDefault.filter(expense => 
                !duplicates.some(dup => dup.id === expense.id)
            );
        }

        let requests = [];
        if(expensesAddedDefault.length > 0) {
            requests.push(...expensesAddedDefault.map(expense => createExpense(userId, expense)));
        }

        if(expensesUpdatedDefault.length > 0) {
            requests.push(...expensesUpdatedDefault.map(expense => updateExpense(userId, expense)));
        }
        
        Promise.allSettled(requests.map(request => request()))
        .then(results => {
            let successes = results
                .filter(result => result.value.realStatus !== 'REJECTED')
                .map(result => new DepenseDTO(result.value));

            let failures = results
                .filter(result => result.status === 'rejected' || result.value.error)
                .map(result => result.value);

            failures.push(...duplicates);
            let result = edition.current.replaceElements(expenses, successes);
            let viewResult = edition.current.replaceElements(filtredView, successes);
            setAddedExpenses(addedExpenses.filter(expense => failures.some(success => success.id === expense.id)));
            setUpdatedExpenses(updatedExpenses.filter(expense => failures.some(success => success.id === expense.id)));
            setExpenses([...result]);
            if(successes.length > 0) {
                setFiltredView([...failures, ...viewResult]);
            } else {
                setFiltredView([...viewResult]);
            }
            setIsloading(false);
        });
    }

    function confirmModal() {
        toggleModal()
        confirm()
    }

    function handleChangeConfirm() {
        setIsloading(true);
        let addDepenseConfirm = [...addedExpenses];
        addDepenseConfirm.push(...updatedExpenses);
        let categorieUsed = new Set();
        const categorieIds = new Set();

        addDepenseConfirm.forEach(depense => {
            if (depense.category && !categorieIds.has(depense.category.id)) {
                categorieUsed.add(depense.category);
                categorieIds.add(depense.category.id);
            }
        });

        let alertTab = []

        categorieUsed.forEach(cat => {
            let depenseTot = addDepenseConfirm.filter(depense => depense.category !== null).filter(depense => depense.category.name === cat.name).reduce((total, depense) => total + depense.amount, 0)
            if(depenseTot > cat.maximumAmount && cat.maximumAmount !== 0) {
                let alert = new AlertDTO({categoryName: cat.name, categoryMontant: cat.maximumAmount, depenseTot: depenseTot});
                alertTab.push(alert)
            }
        })
        setAlertTab(alertTab)

        if(alertTab.length > 0) {
            toggleModal()
        } else {
            confirm(addDepenseConfirm)
        }
    }

    function handleDeleteConfirm() {
        let requests = [];
        setIsloading(true);
        if(deletedExpenses.length > 0) {
            requests.push(...deletedExpenses.map(expense => deleteExpense(userId, expense)));
        }

        Promise.allSettled(requests.map(request => request()))
        .then(results => {
            const successes = results
                .filter(result => result.value.realStatus !== 'REJECTED')
                .map(result => result.value);

            const failures = results
                .filter(result => result.status === 'rejected' || result.value.error)
                .map(result => result.value);
        
            setDeletedExpenses(deletedExpenses.filter(element => failures.some(success => success.id === element.id)));
            setExpenses(expenses.filter(element => failures.some(success => success.id === element.id)));
            setFiltredView(filtredView.filter(element => !successes.some(success => success.id === element.id)));
            setIsloading(false);
        });
    }

    return (
        modal ?
            <AlertPopup toggleModal={toggleModal}
                        confirmModal={confirmModal}
                        alert={alert}/>
            :
            <section className={`${isSectionHidden ? "" : "responsive-hidden"}`}>
                <article className="box-parameter bg-blue-heavy">
                    <label htmlFor="categorySelect">Filtrer par catégorie :
                        <select id="categorySelect" value={selectedCategory} onChange={(e) => changeCategory(e)} className={"selector"}>
                            <option value="">Toutes les catégories</option>
                            {categories.map(category => (
                                <option key={category.name} value={category.name}>
                                    {category.name}
                                </option>
                            ))}
                        </select>
                    </label>
                    {(filtredView.length > 0 && !editMode) &&
                        <div className="box-navigation-parameter" tabIndex="0" onKeyDown={(e) => {
                            handleKBE(e, 0)
                        }} onClick={handleImageClick}>
                            {showChart ? <h2 id="id-edition" className={`text-end marginR1`}>Affichage normal</h2> :
                                <h2 id="id-edition" className={`text-end marginR1`}>Affichage graphique</h2>
                            }
                            {showChart ? <i className='bx bx-list-ul'></i> :
                                <i id="img-graph-dep"
                                     className='bx bxs-pie-chart-alt-2 color-i-graphe' ></i>
                            }

                        </div>
                    }
                    {edit === "edit" && (
                        <div className="box-navigation-parameter" onKeyDown={(e) => {
                            handleKBE(e, 1)
                        }} onClick={(e) => handleEditionMode(e)} tabIndex="0">
                            <h2 id="id-edition" className={`text-end marginR1 ${editMode ? "text-orange" : ""}`}>Mode
                                édition</h2>
                            <i className='bx bxs-edit'></i>
                        </div>
                    )}
                    {!isReloaded && (
                        <div className="box-navigation-parameter" onClick={() => {loadData(localStorage.getItem("IDUSER")); setIsReloaded(true)}} tabIndex="0">
                            <h2 id="id-edition" className={`text-end marginR1`}>Voir mes dépenses</h2>
                            <i className='bx bx-sync'></i>
                        </div>)
                    }
                    {edit === "edit" && (
                        <div className="box-navigation-parameter thead-visible" onClick={() => handleAddDepense()} tabIndex="0">
                            <h2 id="id-edition" className={`text-center ${editMode ? "" : "width2 hidden"}`}>Ajouter une dépense</h2>
                            <i className={`bx bx-plus-circle text-green ${editMode ? "" : "hidden"}`}></i>
                        </div>
                    )}
                </article>
                <div id="edit-confirm" disabled={isLoading} className={`box-parameter bg-blue-heavy  ${editMode ? "" : "hidden"}`}>
                    <ButtonCancelChanges onClick={handleCancelChanges} isInactive={isLoading} styleCSS={isLoading ? "no-interaction" : ""}/>
                    <ButtonDeleteChanges length={deletedExpenses.length} element={"dépenses"} onClick={handleDeleteConfirm} isInactive={isLoading} styleCSS={isLoading ? "no-interaction" : ""}/>
                    <ButtonConfirmChanges length={addedExpenses.length + updatedExpenses.length} onClick={handleChangeConfirm} isInactive={isLoading} styleCSS={isLoading ? "no-interaction" : ""}/>
                </div>
                {editMode && (
                    <h2 className={`${report === "" ? "hidden" : "error-text"}`}>{report}</h2>
                )}
                {!showChart ? (
                        <div id="container-table">
                            <DepensesTab
                                filtredView={filtredView}
                                handleInputChanges={handleInputChanges}
                        formatDate={formatDate}
                        handleCancelOrDelete={handleCancelOrDelete}
                        edition={edition}
                        deletedExpenses={deletedExpenses}
                        updatedExpenses={updatedExpenses}
                        addedExpenses={addedExpenses}
                        currencies={currencies}
                        categories={categories}
                        goals={goals}
                        editMode={editMode}
                        handleAddDepense={handleAddDepense}
                    />
                </div>
                ) : (
                    <div className='container-fix-height-width is-flex is-justify-content-center'>
                        <DepenseChart categories={categories} depenses={filtredView}/>
                    </div>
                )}
            </section>
    );
}

export default Expenses;
