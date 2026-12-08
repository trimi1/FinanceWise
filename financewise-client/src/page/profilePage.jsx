import React, {useEffect, useState} from "react";
import Aside from "../component/aside.jsx";
import Header from "../component/header.jsx";
import ProfileInformation from "../component/profileInformation.jsx";
import ProfileFriendsList from "../component/profileFriendsList.jsx";
import { useStore } from "../store/observableStore.jsx";
import { CopyRight } from "../component/copyRight.jsx";
import { useObservableState } from "../store/observableStore.jsx";

function ProfilePage() {
    const [friendCode, setFriendCode] = useState("");
    const [error, setError] = useState("");
    const [isSectionHidden, setSectionHidden] = useState(false);
    let store = useStore();
    let isHidden = useObservableState((state) => state.isSectionHidden);
    let reportedError = useObservableState((state) => state.errorProfilePage);

    useEffect(() =>
    {
        if(isHidden === true) {
            setSectionHidden(true);
        }

        if(isHidden === false) {
            setSectionHidden(false);
        }
    });

    useEffect(() => {
        // Si reportedError est défini, mettez à jour l'état de error
        if (reportedError) {
            setError(reportedError);
        } else {
            setError(""); // Réinitialisez l'erreur si aucun error n'est rapporté
        }
    }, [reportedError]);

    function addFriends() {
        if (friendCode.length !== 6) {
            setError("Le code de l'ami doit contenir exactement 6 caractères.");
            return;
        }

        store.setState({code: friendCode});
        setFriendCode("");
    }

    return (
        <>
            <Header />
            <main>
                <Aside />
                <section className={`${isSectionHidden ? "" : "responsive-hidden"}`}>
                    <article className="box-parameter bg-blue-heavy">
                        <div className="box-navigation-parameter">
                            <h2 className={`text-end marginR1`}>Mon profil</h2>
                            <i className='bx bx-user'></i>
                        </div>
                        <label> Ajouter un ami via son code
                            <div className="is-flex is-flex-direction-row container-reaserch">
                                <input
                                    type="text"
                                    value={friendCode}
                                    onChange={(e) => setFriendCode(e.target.value)}
                                    placeholder="Entrez le code de votre ami ici"
                                />
                                <button type="submit" onClick={addFriends} className="research-button">Ajouter</button>
                            </div>
                        </label>
                        <label> Rechercher un ami
                            <div className="is-flex is-flex-direction-row container-reaserch">
                                <input
                                type="text"
                                onChange={e => store.setState({friendFilterName: e.target.value})}
                                placeholder="Prénom nom de votre ami"
                                />
                                <i className='bx bx-search-alt-2'></i>
                            </div>
                        </label>
                    </article>
                    <h2 className={`${error === "" ? "hidden" : "error-text"}`}>{error}</h2>
                    <div className="profile-page">
                        <ProfileInformation/>
                        <ProfileFriendsList/>       
                    </div>
                </section>
            </main>
            <CopyRight />
        </>
    );
}

export { ProfilePage };