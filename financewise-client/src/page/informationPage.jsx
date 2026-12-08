import React, {useEffect, useState} from "react";
import Header from "../component/header.jsx";
import Aside from "../component/aside.jsx";
import { CopyRight } from '../component/copyRight.jsx';
import { useObservableState } from "../store/observableStore.jsx";

function InformationPage() {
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

    return (<>
        <Header />
        <main>
            <Aside />
            <section className={`${isSectionHidden ? "" : "responsive-hidden"}`}>
                <h1>Informations 📚</h1>
                <p>Vous trouverez ici des informations utiles pour vous aider à mieux gérer vos finances.</p>
                <div className="is-flex is is-flex-direction-column">
                    <h2>Articles & Vidéos</h2>
                    <div className="is-flex is is-flex-direction-column is-align-items-start">
                        <a href="https://www.lafinancepourtous.com/pratique/vie-perso/regler-ses-litiges/preferer-le-reglement-amiable/le-recours-a-la-mediation/">Le
                            recours à la médiation</a>
                        <a className="marginT2"
                           href="https://www.lafinancepourtous.com/pratique/vie-pro/epargne-salariale-2/l-epargne-salariale-a-grands-traits/loi-de-partage-de-la-valeur/">Loi
                            de partage de la valeur</a>
                        <a className="marginT2"
                           href="https://www.lafinancepourtous.com/juniors/lyceens/reviser-leconomie/">Réviser
                            l'économie</a>
                        <a className="marginT2" href="https://www.youtube.com/watch?v=gMpgpFopSPQ">Combien coûte un
                            crédit immobilier de 100 000 € ?</a>
                    </div>
                </div>
                <div className="is-flex is is-flex-direction-column ">
                    <h2>Calculateurs financiers</h2>
                    <div className="is-flex is-flex-direction-column is-align-items-start">
                        <a href="https://www.lafinancepourtous.com/outils/calculateurs/calculateur-de-tva/">Calculateur
                            de
                            TVA</a>
                        <a className="marginT2"
                           href="https://www.lafinancepourtous.com/outils/calculateurs/calculateur-rachat-credit-immobilier/">Calculateur
                            de rachat de crédit immobilier</a>
                        <a className="marginT2"
                           href="https://www.lafinancepourtous.com/outils/calculateurs/calculateur-de-niveau-de-vie/">Calculateur
                            de niveau de vie</a>
                    </div>
                </div>
            </section>
        </main>
        <CopyRight />
    </>);
}

export { InformationPage }; 