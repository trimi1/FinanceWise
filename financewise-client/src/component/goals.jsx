import React, { useEffect, useState, useRef} from 'react';
import GoalsDTO from "../dto/goalsDTO.js";
import DepenseDTO from "../dto/depenseDTO.js";
import { EditionManager } from '../utils/editionManager.js';
import {getAllCurrency} from "../store/currencyStore.js";
import {getGoals, createGoal, updateGoal, deleteGoal} from "../store/goalStore.js";
import {getExpense} from "../store/expenseStore.js";
import { ButtonCancelChanges, ButtonDeleteChanges, ButtonConfirmChanges} from './buttonEdition.jsx';
import { useObservableState } from "../store/observableStore.jsx";
import GoalsTable from "./goalsTab.jsx";

function Goals() {
    const edition = useRef(new EditionManager());
    const [idCreation, setIdCreation] = useState(-1);
    const [editMode, setEditMode] = useState(false);
    const [defaultGoals, setDefaultGoals] = useState([]);
    const [viewGoals, setViewGoals] = useState([]);
    const [addedGoals, setAddedGoals] = useState([]);
    const [updatedGoals, setUpdatedGoals] = useState([]);
    const [deletedGoals, setDeletedGoals] = useState([]);
    const [devises, setDevises] = useState([]);
    const [depenses, setDepenses] = useState([]);
    const [duplicatedGoals, setDuplicatedGoals] = useState(new Map());
    const [report, setReport] = useState("");
    const [isSectionHidden, setSectionHidden] = useState(false);
    
    let isHidden = useObservableState((state) => state.isSectionHidden);
    useEffect(() =>
    {
        if(isHidden === true) {
            setSectionHidden(true);
        }

        if(isHidden === false) {
            setSectionHidden(false);
        }
    });

    // Cette méthode permet de prendre en compte les changements effectués dans nos composants.
    useEffect(() => {
        console.log("REFRRESH")
        console.log(defaultGoals)
        if (addedGoals) { /* Synchronization */ console.log(addedGoals)}
        if (updatedGoals) { /* synchronization */ console.log(updatedGoals)}
        if (deletedGoals) { /* synchronization */ console.log(deletedGoals)}
        if (viewGoals) { /* synchronization */ console.log(viewGoals)}
        if (duplicatedGoals) { /* synchronization */
            if(duplicatedGoals.size > 0) {
                setReport(`Erreur : Les objectifs suivants sont en double : ${Array.from(duplicatedGoals.values()).map(d => d.name).join(', ')}`);
            } else {
                setReport("");
            }
        }
        if (report) { /* synchronization */ }
    }, [addedGoals, updatedGoals, deletedGoals, viewGoals, duplicatedGoals, report]);

    useEffect(() => {
        getAllCurrency()
            .then(reponse => {
                setDevises(reponse)
            })
            .catch(error => console.log(error))
    }, []);


    useEffect(() => {
        getGoals(localStorage.getItem("IDUSER"))
            .then(array => {
                const goals = array.map(goal => new GoalsDTO(goal))
                setDefaultGoals(goals)
                setViewGoals(goals)
            })
            .catch(error => console.log(error))
    }, []);

    useEffect(() => {
        getExpense(localStorage.getItem("IDUSER"))
            .then(array => {
                const depensesArray = array.map(depense => new DepenseDTO(depense));
                setDepenses(depensesArray);
            });
    }, []);

    // Handle all processes of changing inputs in edit mode.
    function handleInputChange(event, goal, field) {
        goal = edition.current.hasElement(updatedGoals, goal.id) ? new GoalsDTO(updatedGoals.find(g =>g.id === goal.id)) : new GoalsDTO(goal);
        edition.current.updateElement(goal, field, event.target.value, null, null);
        if(defaultGoals.some(g => JSON.stringify(g) === JSON.stringify(goal))) {
            if(edition.current.hasElement(updatedGoals, goal.id)) {
                let result = edition.current.cancelModification(viewGoals, updatedGoals, goal, defaultGoals);
                setUpdatedGoals(result.elements);
                setViewGoals(result.view);
            }
        } else {
            let result = {elements : [], view : []};
            if(edition.current.hasElement(addedGoals, goal.id)) {
                result = edition.current.updateElements(viewGoals, addedGoals, goal);
                setAddedGoals(result.elements);
            } else {
                result = edition.current.updateElements(viewGoals, updatedGoals, goal);
                setUpdatedGoals(result.elements);
            }

            let isDuplicateByDuplicates = edition.current.isDuplicate([...Array.from(duplicatedGoals.values())], goal);
            let isDuplicatedByDefault = edition.current.isDuplicate([...defaultGoals], goal);
            let isDuplicateByAdded = edition.current.isInternalDuplicate([...addedGoals], goal);
            let isDuplicateByUpdated = edition.current.isInternalDuplicate([...updatedGoals], goal);

            setDuplicatedGoals((prevMap) => {
                let updatedMap = new Map(prevMap);
                if(!isDuplicateByDuplicates) {
                    updatedMap.delete(goal.id);
                }

                if(isDuplicatedByDefault || isDuplicateByAdded || isDuplicateByUpdated) {
                    updatedMap.set(goal.id, goal);
                }
                return updatedMap;
            });

            setViewGoals(result.view);
        }
    }
    
    // Activate or deactivate edit mode and refresh the entire state of the editing list.
    function handleEditionMode(event) {
        event.preventDefault();
        setEditMode(!editMode)
        setAddedGoals([])
        setUpdatedGoals([])
        setDeletedGoals([])
        setViewGoals([...defaultGoals]);
        setReport("");
        setDuplicatedGoals(new Map());
    }

    // Allow to create a new goal and update the state of the added goals list and view.
    // Rule: By creating a new goal, its ID will be negative to indicate that it's intended for creation, not for updating.
    // Decrease the negative ID by one for each new goal.
    function handleAddGoal() {
        const newGoal = new GoalsDTO({
            id: idCreation,
            name: "Objectif #" + (addedGoals.length + 1),
            montant: 0.0,
            currency: "Euro",
            deadline: new Date(),
            recommendation: "Ajouter une recommandation"
        });

        setAddedGoals([newGoal, ...addedGoals]);
        setViewGoals([newGoal, ...viewGoals]);
        setIdCreation(idCreation-1);

        let isDuplicatedByDefault = edition.current.isDuplicate([...defaultGoals], newGoal);
        let isDuplicateByAdded = edition.current.isInternalDuplicate([...addedGoals], newGoal);
        let isDuplicateByUpdated = edition.current.isInternalDuplicate([...updatedGoals], newGoal);
        setDuplicatedGoals((prevMap) => {
            let updatedMap = new Map(prevMap);
            if(isDuplicatedByDefault || isDuplicateByAdded || isDuplicateByUpdated) {
                updatedMap.set(newGoal.id, newGoal);
            }
            return updatedMap;
        });
    }
    // This function allows for the cancellation of a single add, update, or delete action. 
    // In the case of deletion, it permits adding a goal to the deletedGoals list or canceling the deletion by deselecting the goal.
    function handleCancelOrDelete(goal) {
        if(edition.current.hasElement(addedGoals, goal.id)) {
            let result = edition.current.removeElement(addedGoals, goal, viewGoals);
            setAddedGoals(result.elements);
            setViewGoals(result.view);
            setDuplicatedGoals((prevMap) => {
                let updatedMap = new Map(prevMap);
                updatedMap.delete(goal.id);
                return updatedMap;
            });
            return;
        }

        if(edition.current.hasElement(updatedGoals, goal.id)) {
            let result = edition.current.cancelModification(viewGoals, updatedGoals, goal, defaultGoals);
            setUpdatedGoals(result.elements);
            setViewGoals(result.view);
            setDuplicatedGoals((prevMap) => {
                let updatedMap = new Map(prevMap);
                updatedMap.delete(goal.id);
                return updatedMap;
            });
            return;
        }
        
        edition.current.hasElement(deletedGoals, goal.id) ? setDeletedGoals(deletedGoals.filter(deletedGoal => deletedGoal.id !== goal.id)) : setDeletedGoals([...deletedGoals, goal]);
    }
    // This function resets all components to an empty state and refreshes the view with default values, which are retrieved from the database.
    function handleCancelChanges() {
        setAddedGoals([])
        setUpdatedGoals([])
        setDeletedGoals([])
        setViewGoals([...defaultGoals])
        setReport("");
        setDuplicatedGoals(new Map());
    }

    // This function sets the IDs of all newly added goals to -1 to indicate they need to be created,
    // while keeping the IDs of updated goals unchanged. It then sends a request to update the database,
    // followed by a synchronization request to refresh all components with the latest database values.
    function handleChangeConfirm() {
        let goals = [...addedGoals, ...updatedGoals];
        let duplicates = edition.current.findDuplicates([...defaultGoals], [...goals]); // Supposant que cette méthode trouve les doublons
        let checkedGoalsAdded = [...addedGoals];
        let checkedGoalsUpdated = [...updatedGoals];
        if (duplicates.length > 0) {
            setDuplicatedGoals((prevMap) => {
                let updatedMap = new Map(prevMap);
                duplicates.forEach((goal) => {
                    updatedMap.set(goal.id, goal);
                });
                return updatedMap;
            });

            checkedGoalsAdded = checkedGoalsAdded.filter(goal =>
                !duplicates.some(dup => dup.id === goal.id)
            );

            checkedGoalsUpdated = checkedGoalsUpdated.filter(goal =>
                !duplicates.some(dup => dup.id === goal.id)
            );
        }

        let requests = [];
        if (checkedGoalsAdded.length > 0) {
            requests.push(...checkedGoalsAdded.map(goal => createGoal(goal)));
        }

        if (checkedGoalsUpdated.length > 0) {
            requests.push(...checkedGoalsUpdated.map(goal => updateGoal(goal)));
        }

        Promise.allSettled(requests.map(request => request()))
        .then(results => {
            let successes = results
                .filter(result => result.value.realStatus !== 'REJECTED')
                .map(result => result.value);

            let failures = results
                .filter(result => result.status === 'rejected' || result.value.error)
                .map(result => result.value);
          
            let result = edition.current.replaceElements(defaultGoals, successes);
            let viewResult = edition.current.replaceElements(viewGoals, successes);
            setAddedGoals(addedGoals.filter(goal => failures.some(success => success.id === goal.id)));
            setUpdatedGoals(updatedGoals.filter(goal => failures.some(success => success.id === goal.id)));
            setDefaultGoals([...result]);
            setViewGoals([...viewResult]);
        });
    }
    // This function sends a request to the FinanceWise API to delete goals, then updates and refreshes the components.
    function handleDeleteConfirm() {
        let requests = [];
        if(deletedGoals.length > 0) {
            requests.push(...deletedGoals.map(goal => deleteGoal(goal)));
        }

        Promise.allSettled(requests.map(request => request()))
        .then(results => {
            const successes = results
                .filter(result => result.value.realStatus !== 'REJECTED')
                .map(result => result.value);

            const failures = results
                .filter(result => result.status === 'rejected' || result.value.error)
                .map(result => result.value);
        
                //Refaire un check pour le message d'erreur
            setDeletedGoals(deletedGoals.filter(element => failures.some(success => success.id === element.id)));
            setDefaultGoals(defaultGoals.filter(element => failures.some(success => success.id === element.id)));
            setViewGoals(viewGoals.filter(element => !successes.some(success => success.id === element.id)));
        });
    }

    // This function patches the date to match the user's current time zone.
    function formatDate(goal) {
        const deadlineDate = updatedGoals.find(g => g.id === goal.id)?.deadline || goal.deadline;
        return new Date(new Date(deadlineDate).getTime() - new Date(deadlineDate).getTimezoneOffset() * 60000);
    }

    return <section className={`${isSectionHidden ? "" : "responsive-hidden"}`}>
        <article className="box-parameter bg-blue-heavy">
            <div className="box-navigation-parameter">
                <h2 className={`text-end marginR1`}>Mes objectifs</h2>
                <i className='bx bxl-sketch'></i>
            </div>
            <div className="box-navigation-parameter">
                <h2 id="id-edition" className={`text-end marginR1 ${editMode ? "text-orange" : ""}`}
                    onClick={handleEditionMode}>Mode édition</h2>
                <i className='bx bxs-edit' onClick={handleEditionMode}></i>
            </div>
            {editMode && (
                <div className="box-navigation-parameter thead-visible" onClick={() => handleAddGoal()} tabIndex="0">
                    <h2 id="id-edition" className={`text-center ${editMode ? "" : "width2 hidden"}`}>Ajouter un objectif</h2>
                    <i className={`bx bx-plus-circle text-green ${editMode ? "" : "hidden"}`}></i>
                </div>
            )}
        </article>
        {editMode && (
            <h2 className={`${report === "" ? "hidden" : "error-text"}`}>{report}</h2>
        )}  
        <div id="edit-confirm" className={`box-parameter bg-blue-heavy ${editMode ? "" : "hidden"}`}>
            <ButtonCancelChanges onClick={handleCancelChanges}/>
            <ButtonDeleteChanges length={deletedGoals.length} element={"objectifs"} onClick={handleDeleteConfirm}/>
            <ButtonConfirmChanges length={addedGoals.length + updatedGoals.length} onClick={handleChangeConfirm}/>
        </div>   
        <div id="container-table">
            <GoalsTable
                goals={viewGoals}
                editMode={editMode}
                onInputChange={handleInputChange}
                onAddGoal={handleAddGoal}
                onCancelOrDelete={handleCancelOrDelete}
                devises={devises}
                depenses={depenses}
                formatDate={formatDate}
                addedGoals={addedGoals}
                updatedGoals={updatedGoals}
                deletedGoals={deletedGoals}
                edition={edition}
            />
        </div>
    </section>
}

export default Goals
