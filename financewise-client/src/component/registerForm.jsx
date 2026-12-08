import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "../resources/style.css";
import {registerUser} from "../store/userStore.js";

function RegisterForm() {
    const [isVisible, setIsVisible] = useState(false);
    const [isVisibleConfirm, setIsVisibleConfirm] = useState(false);
    const [firstName, setFirstName] = useState("");
    const [lastName, setLastName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [isDisabled, setIsDisabled] = useState(true);
    const [report, setReport] = useState("");

    const navigate = useNavigate();

    let regexProtection = /^[^<>&]*$/;
    let regexEmail = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    let regexPassword = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^a-zA-Z0-9]).{7,100}$/;

    const handleVisibilityPassword = () => {
        setIsVisible(!isVisible);
    };

    const handleVisibilityPswdConfirm = () => {
        setIsVisibleConfirm(!isVisibleConfirm);
    };

    useEffect(() => {
        if (regexEmail.test(email) && regexProtection.test(password) && regexPassword.test(password)  && password === confirmPassword) {
            setIsDisabled(false);
        } else {
            setIsDisabled(true);
        }
    }, [email, password, confirmPassword]);

    const register = async (firstName, lastName, email, password) => {
        try {
            const response = await registerUser(firstName, lastName, email, password)
            if (!response.ok) {
                console.log(response.status)
                if (response.status === 500) {
                    throw new Error("Erreur : 500");
                }
                throw new Error(`Erreur HTTP POST : ${response.status}`);
            }

            const data = await response.json();
            localStorage.setItem("TOKEN", data.token);
            localStorage.setItem("IDUSER", data.idUser)
            navigate("/home");
        } catch (error) {
            setReport(
                error.message === "Erreur : 500"
                    ? "Une erreur est survenue lors de votre enregistrement. Veuillez réessayer."
                    : "Erreur de connexion : Service injoignable."
            );
            document.getElementById("error-Text-register").className = "error-text";
        }
    };

    const handleSubmition = (event) => {
        event.preventDefault();
        register(firstName, lastName, email, password);
    };

    return (<form onSubmit={handleSubmition} className="box-form-login-register">
                <h2 id="error-Text-register">{report}</h2>
                <div id="tow-label-one-row">   
                    <label className="marginR5">
                        Nom
                        <input
                            type="text"
                            required
                            maxLength="100"
                            pattern="^[^<>&]*$"
                            value={lastName}
                            onChange={(e) => setLastName(e.target.value)}
                            autoComplete="family-name"
                        />
                    </label>
                    <label>
                        Prénom
                        <input
                            type="text"
                            required
                            maxLength="100"
                            pattern="^[^<>&]*$"
                            value={firstName}
                            onChange={(e) => setFirstName(e.target.value)}
                            autoComplete="given-name"
                        />
                    </label>
                </div>
                <label>
                    Email
                    <input
                        type="email"
                        required
                        maxLength="250"
                        pattern="^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        autoComplete="email"
                    />
                </label>
                <label>
                    Mot de passe
                    <div className="box-input-password">
                        <input
                            type={isVisible ? "text" : "password"}
                            value={password}
                            required
                            minLength="7"
                            pattern="^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^a-zA-Z0-9]).{7,100}$"
                            onChange={(e) => setPassword(e.target.value)}
                        />
                        {isVisible ? <i className='bx bxs-hide text-black' onClick={handleVisibilityPassword}></i> : <i className='bx bxs-show text-black' onClick={handleVisibilityPassword}></i>}
                    </div>
                </label>
                <label>
                    Confirmer votre mot de passe
                    <div className="box-input-password">
                        <input
                            type={isVisibleConfirm ? "text" : "password"}
                            value={confirmPassword}
                            required
                            minLength="7"
                            pattern="^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^a-zA-Z0-9]).{7,100}$"
                            onChange={(e) => setConfirmPassword(e.target.value)}
                        />
                        {isVisibleConfirm ? <i className='bx bxs-hide text-black' onClick={handleVisibilityPswdConfirm}></i> : <i className='bx bxs-show text-black' onClick={handleVisibilityPswdConfirm}></i>}
                    </div>
                </label>
                <button
                    type="submit"
                    disabled={isDisabled}
                    className="btnWhite"
                    style={{ opacity: isDisabled ? 0.3 : 1 }}
                >
                    Confirmer
                </button>
            </form>
    );
}

export { RegisterForm };
