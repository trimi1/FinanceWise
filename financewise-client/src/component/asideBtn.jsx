import React from 'react';
import { Link } from 'react-router-dom';
import { useNavigate } from 'react-router-dom';

function AsideBtn({ title, link, icon, onClick, state, hidden}) {
    const navigate = useNavigate();

    return (
        // Retirer alone-lougout du css
        <li className={`${title === "Logs" ? ' alone-log' : ''}`} onClick={onClick}>
            <Link style={{display: hidden}} to={link} state={state}>{title}</Link>
            <i className={icon} onClick={() => navigate(link, { state })}></i>
        </li>
    );
}

export default AsideBtn;
