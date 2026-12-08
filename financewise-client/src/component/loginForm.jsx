import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "../resources/style.css";
import {loginUser} from "../store/userStore.js";

function LoginForm() {
    const [password, setPassword] = useState("");
    const [email, setEmail] = useState("");
    const [isVisible, setIsVisible] = useState(false);
    const [isDisabled, setIsDisabled] = useState(true);
    const [report, setReport] = useState("");

    let regexProtection = /^[^<>&]*$/;
    let regexEmail = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    let regexPassword = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^a-zA-Z0-9]).{7,100}$/;

    const navigate = useNavigate();

    const handlePassword = (event) => {
        setPassword(event.target.value);
    };

    const handleEmail = (event) => {
        setEmail(event.target.value);
    };

    const handleVisibilityPassword = (event) => {
        event.preventDefault();
        setIsVisible(!isVisible);
    };

    useEffect(() => {
        if (regexEmail.test(email) && regexPassword.test(password)) {
            setIsDisabled(false);
        } else {
            setIsDisabled(true);
        }
    }, [password, email]);

    const login = async (email, password) => {
        loginUser(email, password)
            .then((data) => {
                localStorage.setItem("TOKEN", data.token);
                localStorage.setItem("IDUSER", data.idUser)
                navigate("/home");
            })
            .catch((error) => {
                if (error.message === "Erreur : client" ) {
                    setReport("Erreur de connexion : Veuillez vérifier vos identifiants.");
                } else {
                    setReport("Erreur de connexion : Service injoignable.");
                }
                document.getElementById('error-Text-login').setAttribute("class", "error-text");
            });
    };

    const handleSubmition = (event) => {
        event.preventDefault();
        login(email, password);
    };

    return ( <form onSubmit={handleSubmition} className="box-form-login-register">
                <h2 id="error-Text-login">{report}</h2>
                <label className="">
                    Email
                    <input
                        type="email"
                        required="required"
                        maxLength="250"
                        pattern="^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$"
                        className=""
                        value={email}
                        onChange={handleEmail}
                        autoComplete="email"
                    />
                </label>
                <label>
                    Mot de passe
                    <div className="box-input-password">
                        <input
                            type={isVisible ? "text" : "password"}
                            value={password}
                            required="required"
                            minLength="7"
                            pattern="^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^a-zA-Z0-9]).{7,100}$"
                            onChange={handlePassword}
                        />
                        {isVisible ? <i className='bx bxs-hide text-black' onClick={handleVisibilityPassword}></i> : <i className='bx bxs-show text-black' onClick={handleVisibilityPassword}></i>}
                    </div>
                </label>
                <button type="submit" className="btnWhite" disabled={isDisabled}style={{ opacity: isDisabled ? 0.3 : 1 }}>
                    Confirmer
                </button>
            </form>
    );
}

export { LoginForm };
