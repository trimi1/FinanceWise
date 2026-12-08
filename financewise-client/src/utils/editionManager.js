class EditionManager {
    constructor() {
    }

    hasElement(elements, id) {
        return elements.some(e => e.id === id)
    }

    updateElement(element, field, value, goals, categories) {
        if(field === "goal") {
            value === "null" ?  element.setProperty(field, null) : element.setProperty(field, goals.find(g => g.id === Number(value)));
        } else if(field === "category") {
            value === "null" ?  element.setProperty(field, null) : element.setProperty(field, categories.find(c => c.id === Number(value)));
        } else {
            element.setProperty(field, value)
        }
    }

    updateElements(view, elements, element) {
        let index = elements.findIndex(g => g.id === element.id);
        let updatedElements = this.hasElement(elements, element.id) ? [...elements.slice(0, index), element, ...elements.slice(index + 1)] 
        : [...elements, element];
        index = view.findIndex(e => e.id === element.id);
        return {
            elements : updatedElements,
            view : [...view.slice(0, index), element, ...view.slice(index + 1)]
        }
    }

    cancelModification(view, elements, element, defaultElements) {
        let index = elements.findIndex(e => e.id === element.id);
        let updatedElements = elements.filter((_, i) => i !== index);
        index = view.findIndex(e => e.id === element.id);
        let restoredElement = defaultElements.find(e => e.id === element.id);
        return {
            elements : updatedElements,
            view : [...view.slice(0, index), restoredElement, ...view.slice(index + 1)]
        }
    }

    removeElement(elements, element, view) {
        let index = elements.findIndex(e => e.id === element.id);
        let reduceElements = elements.filter((_, i) => i !== index)
        index = view.findIndex(e => e.id === element.id);
        return {
            elements : reduceElements,
            view : [...view.slice(0, index), ...view.slice(index + 1)]
        }
    }

    replaceElements(elements, elementsForReplacement) {
        if(elementsForReplacement.length == 0) {
            return elements;
        }

        elements = elements.filter(e => e.id > -1);
        const replacementMap = new Map(
            [...elements, ...elementsForReplacement].map(item => [item.id, item])
        );
        return Array.from(replacementMap.values());
    }

    findDuplicates(existingElements, elements) {
        let existingElementsCopy = existingElements.map(element => ({ ...element }));
        let elementsCopy = elements.map(element => ({ ...element }));
        existingElementsCopy.forEach(element => {
            element.name = element.name.toLowerCase().trim();
        });
        
        elementsCopy.forEach(element => {
            element.name = element.name.toLowerCase().trim();
        });

        let duplicateDefault = elementsCopy.filter(element => 
            existingElementsCopy.some(e => e.name === element.name && e.id !== element.id)
        );

        let duplicateElements = elementsCopy.filter((element, index, self) => 
            self.some((e, i) => e.name === element.name && i !== index)
        );
        
        let allDuplicate = [...duplicateElements, ...duplicateDefault];
        let uniqueDuplicates = allDuplicate.reduce((acc, element) => {
            if (!acc.some(e => e.id === element.id)) {
                acc.push(element);
            }
            return acc;
        }, []);
        return uniqueDuplicates;
    }

    isDuplicate(duplicates, element) {
        let normalizedElementName = element.name.toLowerCase().trim();
        let exists = duplicates.some(e => e.name.toLowerCase().trim() === normalizedElementName && e.id !== element.id);
        return exists;
    }

    isInternalDuplicate(duplicates, element) {
        let normalizedElementName = element.name.toLowerCase().trim();
        let exists = duplicates.some(e => 
            e.name.toLowerCase().trim() === normalizedElementName && e.id !== element.id
        );
        return exists;
    }
    
} 

export { EditionManager };