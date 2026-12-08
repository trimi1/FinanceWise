import {useEffect, useState } from "react";
import { Link } from 'react-router-dom';
import {getUser} from "../store/userStore.js";
import { useObservableState } from "../store/observableStore.jsx";

function Header() {
    const [fullname, setFullName] = useState("")
    let isHidden = useObservableState((state) => state.isSectionHidden);

    useEffect(() => {
        getUser(localStorage.getItem("IDUSER"))
            .then(data => {
                setFullName(data.firstName + ' ' + data.lastName)
            })
            .catch(error => {
                console.log(error.message)
            });
    }, []);

    return <header className="is-justify-content-space-between">
    <div id="name-project-link" className="is-flex is-align-items-center is-justify-content-center bg-blue-heavy">
        <Link to="/home" className="is-flex is-justify-content-center is-align-items-center text-White" state={{hidden: isHidden ? "none" : "" }}>Finance Wise</Link>
        <i className='bx bx-money-withdraw'></i>
    </div>
    <li className="is-flex is-justify-content-center is-align-items-center marginR1">
        <Link to="/profil" state={{hidden: isHidden ? "none" : "" }}>{fullname}</Link>
        <i className='bx bx-user'></i>
    </li>
</header>
}

export default Header