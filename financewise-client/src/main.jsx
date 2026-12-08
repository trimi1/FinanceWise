import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthPage } from './page/authPage.jsx';
import { HomePage } from './page/homePage.jsx';
import { GoalsPage } from './page/goalsPage.jsx';
import { DepensesPage } from "./page/depensesPage.jsx";
import { CategoriesPage } from "./page/categoriesPage.jsx";
import { InvestmentsPage } from "./page/investmentsPage.jsx";
import { ProfilePage } from "./page/profilePage.jsx";
import ProtectedRoutes from "./utils/ProtectedRoutes.jsx";
import { ChatbotPage } from "./page/chatbotPage.jsx";
import QuizzPage from './page/quizzPage.jsx';
import { InformationPage } from './page/informationPage.jsx';
import { StoreProvider } from './store/observableStore.jsx';
import LogPage from "./page/logPage.jsx";

createRoot(document.getElementById('root')).render(
    <StrictMode>
          <StoreProvider>
            <Router>
                <Routes>
                    <Route path="/" element={<AuthPage />} />
                    <Route element={<ProtectedRoutes />} >
                        <Route path="/home" element={<HomePage />} />
                        <Route path="/depenses/:userId/:edit" element={<DepensesPage />} />
                        <Route path="/category" element={<CategoriesPage />} />
                        <Route path="/goals" element={<GoalsPage />} />
                        <Route path="/advices" element={<ChatbotPage />} />
                        <Route path="/investments" element={<InvestmentsPage />} />
                        <Route path="/quizz" element={<QuizzPage />}/>
                        <Route path="/informations" element={<InformationPage />}/>
                        <Route path="/profil" element={<ProfilePage />}/>
                        <Route element={<ProtectedRoutes requiredRole="Admin" />}>
                            <Route path="/log" element={<LogPage />}/>
                        </Route>
                    </Route>
                </Routes>
            </Router>  
        </StoreProvider>
    </StrictMode>
);
