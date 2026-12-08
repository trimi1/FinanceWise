import React, { createContext, useContext, useEffect, useState } from 'react';
import { BehaviorSubject } from 'rxjs';

class ObservableStore {
    constructor(initialState) {
        this.subject = new BehaviorSubject(initialState);
    }

    get stateChanged() {
        return this.subject.asObservable();
    }

    getState(deepCopy = false) {
        return deepCopy ? { ...this.subject.value } : this.subject.value;
    }

    setState(changedState) {
        const newState = {
            ...this.getState(),
            ...changedState,
        };
        this.subject.next(newState);
    }
}

// Exemple d'initialisation du magasin
const store = new ObservableStore({ count: 0 });

// Créer un contexte React pour le magasin
const StoreContext = createContext(store);

// Hook personnalisé pour accéder facilement au magasin
export const useStore = () => {
    return useContext(StoreContext);
};

// Fournisseur de contexte pour englober l'application
export const StoreProvider = ({ children }) => {
    return <StoreContext.Provider value={store}>{children}</StoreContext.Provider>;
};

export const useObservableState = (selector) => {
    const store = useStore();
    const [state, setState] = useState(() => selector(store.getState()));

    useEffect(() => {
        const subscription = store.stateChanged.subscribe((newState) => {
            setState(selector(newState));
        });
        return () => subscription.unsubscribe();
    }, [store, selector]);

    return state;
};