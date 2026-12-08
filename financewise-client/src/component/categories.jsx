import React, {useEffect, useRef, useState} from "react";
import CategoryDTO from "../dto/categoryDTO.js";
import {getCategories, saveCategory, updateCategory, deleteCategory} from "../store/categoriesStore.js";
import {EditionManager} from "../utils/editionManager.js";
import {getAllCurrency} from "../store/currencyStore.js";
import {ButtonCancelChanges, ButtonDeleteChanges, ButtonConfirmChanges} from "./buttonEdition.jsx";
import { useObservableState } from "../store/observableStore.jsx";
import CategoriesTable from "./categoriesTab.jsx";

function Categories() {
    const edition = useRef(new EditionManager());
    const [editMode, setEditMode] = useState(false);
    const [idCreation, setIdCreation] = useState(-1);
    const [defaultCategories, setDefaultCategories] = useState([]);
    const [viewCategories, setViewCategories] = useState([]);
    const [addedCategories, setAddedCategories] = useState([]);
    const [updatedCategories, setUpdatedCategories] = useState([]);
    const [deletedCategories, setDeletedCategories] = useState([]);
    const [duplicatedCategories , setDuplicatedCategories] = useState(new Map());
    const [devises, setDevises] = useState([]);
    const [report, setReport] = useState("");
    const [isSectionHidden, setSectionHidden] = useState(false);

    let isHidden = useObservableState((state) => state.isSectionHidden);

    // Cette méthode permet de prendre en compte les changements effectués dans nos composants.
    useEffect(() => {
        if (addedCategories || updatedCategories || deletedCategories || viewCategories) {
            /* Synchronization */
        }

        if (duplicatedCategories) { /* synchronization */ 
            if(duplicatedCategories.size > 0) {
                setReport(`Erreur : Les catégories suivantes sont en double : ${Array.from(duplicatedCategories.values()).map(d => d.name).join(', ')}`);
            } else {
                setReport("");
            }
        }
        if(report) { /* synchronization */ }
    }, [addedCategories, updatedCategories, deletedCategories, viewCategories, duplicatedCategories, report]);

    useEffect(() =>
    {
        if(isHidden === true) {
            setSectionHidden(true);
        }

        if(isHidden === false) {
            setSectionHidden(false);
        }
    });

    // Load all currencies and update the state of currencies at the first load of the component
    useEffect(() => {
        getAllCurrency()
            .then(reponse => {
                setDevises(reponse)
            })
            .catch(error => console.log(error))
    }, []);
    // Load all categories and update the state of default categories and view at the first load of the component.
    useEffect(() => {
        getCategories(localStorage.getItem("IDUSER"))
            .then(data => {
                setDefaultCategories(data)
                setViewCategories(data)
            })
            .catch(error => console.log(error))
    }, []);

    // Handle all processes of changing inputs in edit mode.
    function handleInputChange(event, category, field) {
        category = edition.current.hasElement(updatedCategories, category.id)
            ? new CategoryDTO(updatedCategories.find(c => c.id === category.id)) : new CategoryDTO(category);
        edition.current.updateElement(category, field, event.target.value, null, null);
        if (defaultCategories.some(c => JSON.stringify(c) === JSON.stringify(category))) {
            if (edition.current.hasElement(updatedCategories, category.id)) {
                let result = edition.current.cancelModification(viewCategories, updatedCategories, category, defaultCategories);
                setUpdatedCategories(result.elements);
                setViewCategories(result.view);
            }
        } else {
            let result = {elements : [], view : []};
            if (edition.current.hasElement(addedCategories, category.id)) {
                result = edition.current.updateElements(viewCategories, addedCategories, category);
                setAddedCategories(result.elements);
            } else {
                result = edition.current.updateElements(viewCategories, updatedCategories, category);
                setUpdatedCategories(result.elements);
            }

            let isDuplicateByDuplicates = edition.current.isDuplicate([...Array.from(duplicatedCategories.values())], category);
            let isDuplicatedByDefault = edition.current.isDuplicate([...defaultCategories], category);
            let isDuplicateByAdded = edition.current.isInternalDuplicate([...addedCategories], category);
            let isDuplicateByUpdated = edition.current.isInternalDuplicate([...updatedCategories], category);

            setDuplicatedCategories((prevMap) => {
                let updatedMap = new Map(prevMap);
                if(!isDuplicateByDuplicates) {
                    updatedMap.delete(category.id);
                }

                if(isDuplicatedByDefault || isDuplicateByAdded || isDuplicateByUpdated) {
                    updatedMap.set(category.id, category);
                }
                return updatedMap;
            });

            setViewCategories(result.view);
        }
    }

    function handleEditionMode(event) {
        event.preventDefault();
        setEditMode(!editMode);
        setAddedCategories([]);
        setUpdatedCategories([]);
        setDeletedCategories([]);
        setViewCategories(defaultCategories);
        setReport("");
        setDuplicatedCategories(new Map());
    }

    function handleAddCategory() {
        const newCategory = new CategoryDTO({
            id: idCreation,
            name: "Nouvelle Catégorie #" + (addedCategories.length + 1),
            maximumAmount: 0,
            currency: "Euro",
        });

        setAddedCategories([newCategory, ...addedCategories]);
        setViewCategories([newCategory, ...viewCategories]);
        setIdCreation(idCreation - 1);

        let isDuplicatedByDefault = edition.current.isDuplicate([...defaultCategories], newCategory);
        let isDuplicateByAdded = edition.current.isInternalDuplicate([...addedCategories], newCategory);
        let isDuplicateByUpdated = edition.current.isInternalDuplicate([...updatedCategories], newCategory);
        setDuplicatedCategories((prevMap) => {
            let updatedMap = new Map(prevMap);
            if(isDuplicatedByDefault || isDuplicateByAdded || isDuplicateByUpdated) {
                updatedMap.set(newCategory.id, newCategory);
            }
            return updatedMap;
        });
    }

    function handleCancelOrDelete(category) {
        if (edition.current.hasElement(addedCategories, category.id)) {
            let result = edition.current.removeElement(addedCategories, category, viewCategories);
            setAddedCategories(result.elements);
            setViewCategories(result.view);
            setDuplicatedCategories((prevMap) => {
                let updatedMap = new Map(prevMap);
                updatedMap.delete(category.id);
                return updatedMap; 
            });
            return;
        }

        if (edition.current.hasElement(updatedCategories, category.id)) {
            let result = edition.current.cancelModification(viewCategories, updatedCategories, category, defaultCategories);
            setUpdatedCategories(result.elements);
            setViewCategories(result.view);
            setDuplicatedCategories((prevMap) => {
                let updatedMap = new Map(prevMap);
                updatedMap.delete(category.id);
                return updatedMap; 
            });
            return;
        }

        edition.current.hasElement(deletedCategories, category.id)
            ? setDeletedCategories(deletedCategories.filter(deletedCategory => deletedCategory.id !== category.id))
            : setDeletedCategories([...deletedCategories, category]);
    }

    function handleCancelChanges() {
        setAddedCategories([]);
        setUpdatedCategories([]);
        setDeletedCategories([]);
        setViewCategories([...defaultCategories]);
        setReport("");
        setDuplicatedCategories(new Map());
    }

    function handelChangeConfirm() {
        let categories = [...addedCategories, ...updatedCategories];
        let duplicates = edition.current.findDuplicates([...defaultCategories], [...categories]);
        let checkedCatAdded = [...addedCategories];
        let checkedCatUpdated = [...updatedCategories];
        if (duplicates.length > 0) {
            setDuplicatedCategories((prevMap) => {
                let updatedMap = new Map(prevMap);
                duplicates.forEach((category) => {
                    updatedMap.set(category.id, category);
                });
                return updatedMap;
            });
       
            checkedCatAdded = checkedCatAdded.filter(category => 
                !duplicates.some(dup => dup.id === category.id)
            );
            
            checkedCatUpdated = checkedCatUpdated.filter(category => 
                !duplicates.some(dup => dup.id === category.id)
            );
        }

        let requests = [];
        if(checkedCatAdded.length > 0) {
            requests.push(...checkedCatAdded.map(category => saveCategory(category)));
        }

        if(checkedCatUpdated.length > 0) {
            requests.push(...checkedCatUpdated.map(category => updateCategory(category)));
        }

        Promise.allSettled(requests.map(request => request()))
        .then(results => {
            let successes = results
                .filter(result => result.value.realStatus !== 'REJECTED')
                .map(result => result.value);
            let failures = results
                .filter(result => result.status === 'rejected' || result.value.error)
                .map(result => result.value);
            failures.push(...duplicates);
            let result = edition.current.replaceElements(defaultCategories, successes);
            let viewResult = edition.current.replaceElements(viewCategories, successes);
            setAddedCategories(addedCategories.filter(category => failures.some(failure => failure.id === category.id)));
            setUpdatedCategories(updatedCategories.filter(category => failures.some(failure => failure.id === category.id)));
            setDefaultCategories([...result]);
            if(successes.length > 0) {
                setViewCategories([...failures, ...viewResult]);
            } else {
                setViewCategories([...viewResult]);
            }
        });
    }

    function handleDeleteConfirm() {
        let requests = [];
        if(deletedCategories.length > 0) {
            requests.push(...deletedCategories.map(category => deleteCategory(category)));
        }

        Promise.allSettled(requests.map(request => request()))
        .then(results => {
            const successes = results
                .filter(result => result.value.realStatus !== 'REJECTED')
                .map(result => result.value);

            const failures = results
                .filter(result => result.status === 'rejected' || result.value.error)
                .map(result => result.value);
        
            setDeletedCategories(deletedCategories.filter(element => failures.some(success => success.id === element.id)));
            setDefaultCategories(defaultCategories.filter(element => failures.some(success => success.id === element.id)));
            setViewCategories(viewCategories.filter(element => !successes.some(success => success.id === element.id)));
        });
    }


    return <section className={`${isSectionHidden ? "" : "responsive-hidden"}`}>
        <article className="box-parameter bg-blue-heavy">
            <div className="box-navigation-parameter">
                <h2 className={`text-end marginR1`}>Mes categories</h2>
                <i className='bx bx-folder'></i>
            </div>
            <div className="box-navigation-parameter">
                <h2 id="id-edition" className={`text-end marginR1 ${editMode ? "text-orange" : ""}`}
                    onClick={handleEditionMode}>Mode édition</h2>
                <i className='bx bxs-edit' onClick={handleEditionMode}></i>
            </div>
            {editMode && (
                        <div className="box-navigation-parameter thead-visible" onClick={() => handleAddCategory()} tabIndex="0">
                            <h2 id="id-edition" className={`text-center ${editMode ? "" : "width2 hidden"}`}>Ajouter une catégorie</h2>
                            <i className={`bx bx-plus-circle text-green ${editMode ? "" : "hidden"}`}></i>
                        </div>
            )}
        </article>
        {editMode && (
            <h2 className={`${report === "" ? "hidden" : "error-text"}`}>{report}</h2>
        )}
        <div id="edit-confirm" className={`box-parameter bg-blue-heavy ${editMode ? "" : "hidden"}`}>
            <ButtonCancelChanges onClick={handleCancelChanges}/>
            <ButtonDeleteChanges length={deletedCategories.length} element={"catégories"}
                                 onClick={handleDeleteConfirm}/>
            <ButtonConfirmChanges length={addedCategories.length + updatedCategories.length}
                                  onClick={handelChangeConfirm} />
        </div>
        <div id="container-table">
            <CategoriesTable
                categories={viewCategories}
                editMode={editMode}
                onInputChange={handleInputChange}
                onAddCategory={handleAddCategory}
                onCancelOrDelete={handleCancelOrDelete}
                devises={devises}
                addedCategories= {addedCategories}
                updatedCategories={updatedCategories}
                deletedCategories={deletedCategories}
                edition={edition}
            />
        </div>
    </section>
}

export default Categories;