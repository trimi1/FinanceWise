import React, {useEffect, useState} from 'react';
import ProfileDTO from "../dto/profileDTO.js";
import {changeCode, getUser} from "../store/userStore.js";

function ProfileInformation() {

    const [user, setUser] = useState(new ProfileDTO());
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        getUser(localStorage.getItem("IDUSER"))
            .then(array => {
                const profil = new ProfileDTO(array);
                setUser(profil);
            });
    }, []);

    const toggleVisibility = () => {
        setIsVisible(prevState => !prevState);
    };

    const scrambleText = text => {
        return text.split('').map(() => '*').join('');
    };

    function changeSecretCode() {
        changeCode(localStorage.getItem("IDUSER"))
            .then(response => getUser(localStorage.getItem("IDUSER")))
            .then(array => {
                const profil = new ProfileDTO(array);
                setUser(profil);
            });
    }

    return (
        <article className="box-profile">
            <h2>Mes informations</h2>
            <p><strong>Nom : </strong>{user.lastName}</p>
            <p><strong>Prénom : </strong>{user.firstName}</p>
            <p><strong>Email : </strong>{user.email}</p>
            <p>
                <strong>Code ami : </strong>
                {isVisible ? user.code : scrambleText(user.code)}
                {isVisible ? <i className='bx bxs-hide' onClick={toggleVisibility}></i> : <i className='bx bx-show' onClick={toggleVisibility}></i>}
                <i className='bx bx-rotate-right'  onClick={changeSecretCode}></i>
            </p>
        </article>
    );
}

export default ProfileInformation;
