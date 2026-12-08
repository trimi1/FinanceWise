import { CopyRight } from '../component/copyRight.jsx';
import { LoginForm } from '../component/loginForm.jsx';
import { RegisterForm } from '../component/registerForm.jsx';
import { useEffect, useState } from 'react';

function AuthPage() {
    const [selectedForm, setSelectedForm] = useState('login');

    useEffect(() => {
        if (selectedForm) { /* Synchronization */ }
    }, [selectedForm]);

    function handleSelectForm(selected) {
        setSelectedForm(selected);
    }
    
    return (<>
        <header className="is-flex flex-direction-row is-justify-content-center bg-blue-heavy">
            <h2 className="text-White">Finance Wise</h2>
        </header>
        <main className="box-auth-register">
            <div className='box-login-register'>
                <div className='box-form-selected'>
                <input 
                        type="radio" 
                        id="login" 
                        name="form-selector" 
                        className="select-btn-form" 
                        checked={selectedForm === "login"} 
                        onChange={() => handleSelectForm("login")} 
                    />
                    <label htmlFor="login" className="select-btn-label">
                        Se connecter
                    </label>
                    <input 
                        type="radio" 
                        id="register" 
                        name="form-selector" 
                        className="select-btn-form" 
                        checked={selectedForm === "register"} 
                        onChange={() => handleSelectForm("register")} 
                    />
                    <label htmlFor="register" className="select-btn-label">
                        S'inscrire
                    </label>
                </div>
                {selectedForm === "login" && 
                    <div className='is-flex is-flex-direction-column height-100'>
                        <LoginForm />
                        <h2 className="bottom">
                            Si vous n'êtes pas encore inscrit, <strong onClick={() => handleSelectForm("register")}>inscrivez-vous</strong>.
                        </h2>
                    </div>
                }
                {selectedForm === "register" && 
                    <div className='is-flex is-flex-direction-column height-100'>
                        <RegisterForm />
                        <h2 className="bottom">
                            Si vous avez déjà un compte, <strong onClick={() => handleSelectForm("login")}>connectez-vous</strong>.
                        </h2>
                    </div>
                }           
            </div>
        </main>
        <CopyRight style={"bg-blue-heavy text-White"}/>
    </>);
}

export { AuthPage };
