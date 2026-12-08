import React, { useState, useEffect } from "react";
import { useLocation } from 'react-router-dom';
import { logout } from "../store/userStore";
import { jwtDecode } from "jwt-decode"
import { useStore } from "../store/observableStore.jsx";
import AsideBtn from "./asideBtn.jsx";

function Aside() {
    const [isHidden, setIsHidden] = useState(false);
    const location = useLocation();
    let store = useStore();

    useEffect(() => {
        if (location.state) {
            let hidden = location.state.hidden;
            if (hidden === "none") {
                setIsHidden(true);
                store.setState({isSectionHidden: true});
            } else if (hidden === "") {
                setIsHidden(false);
                store.setState({isSectionHidden: false});
            }
        }
    }, [location.state]);

    function changeStateHidden(hidden) {
        setIsHidden(hidden);
        store.setState({isSectionHidden: hidden});
    }

    const handleLogout = () => {
        logout();
    };

    const getUserRoles = (token) => {
        if (!token) return [];
        const decoded = jwtDecode(token);
        return decoded.role || '';
    };

    const userRole = getUserRoles(localStorage.getItem("TOKEN"));
    const isAuthorized = (requiredRole) => {
        return userRole === requiredRole;
    };

    return <aside className={`is-flex is-align-items-center is-justify-content-space-between bg-blue-heavy ${isHidden ? 'hidden-menu-aside' : ""}`}>
            <div className="is-flex is-flex-direction-row is-align-items-center width100 border-bottom-white">
                <h2 onClick={() => changeStateHidden(!isHidden)}  className={isHidden ? "hidden" : ""}>Menu principal</h2>
                {isHidden ? <i className='bx bx-chevron-up' onClick={() => changeStateHidden(!isHidden)}></i> :
                    <i className='bx bx-chevron-down' onClick={() => changeStateHidden(!isHidden)}></i>}
            </div>
            <ul className={`${isHidden ? 'aside-hidden-ul' : 'aside-ul'}`}>
                <AsideBtn title="Accueil" link="/home" icon="bx bx-home-alt-2" hidden={isHidden ? "none" : ""} state={{hidden: isHidden ? "none" : "" }}/>
                <AsideBtn title="Mon profil" link="/profil" icon="bx bx-user"  hidden={isHidden ? "none" : ""} state={{hidden: isHidden ? "none" : "" }}/>
                <AsideBtn
                    title="Mes dépenses"
                    link={`/depenses/${localStorage.getItem("IDUSER")}/edit`}
                    icon="bx bx-money"
                    state={{ accessedFromLink: true, hidden: isHidden ? "none" : "" }}
                    hidden={isHidden ? "none" : ""}
                />
                <AsideBtn title="Mes catégories" link="/category" icon="bx bx-folder" hidden={isHidden ? "none" : ""} state={{hidden: isHidden ? "none" : "" }}/>
                <AsideBtn title="Mes objectifs" link="/goals" icon="bx bxl-sketch" hidden={isHidden ? "none" : ""} state={{hidden: isHidden ? "none" : "" }}/>
                <AsideBtn title="Conseils - chat" link="/advices" icon="bx bx-message-dots" hidden={isHidden ? "none" : ""} state={{hidden: isHidden ? "none" : "" }}/>
                <AsideBtn title="Investissements" link="/investments" icon="bx bx-bar-chart" hidden={isHidden ? "none" : ""} state={{hidden: isHidden ? "none" : "" }}/>
                <AsideBtn title="Quizz" link="/quizz" icon="bx bx-joystick" hidden={isHidden ? "none" : ""} state={{hidden: isHidden ? "none" : "" }}/>
                <AsideBtn title="Informations" link="/informations" icon="bx bx-book-bookmark" hidden={isHidden ? "none" : ""} state={{hidden: isHidden ? "none" : "" }}/>
                {isAuthorized('Admin') && <AsideBtn title="Logs" link="/log" icon="bx bx-info-square" hidden={isHidden ? "none" : ""} state={{hidden: isHidden ? "none" : "" }}/>}
                <AsideBtn
                    title="Logout"
                    link="/"
                    icon="bx bx-log-out"
                    onClick={() => { handleLogout(); changeStateHidden(!isHidden); }}
                    hidden={isHidden ? "none" : ""}
                    state={{hidden: isHidden ? "none" : "" }}
                />
            </ul>
    </aside>
}

export default Aside