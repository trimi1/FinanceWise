import { Outlet, Navigate } from 'react-router-dom';
import { jwtDecode } from "jwt-decode"
const getUserRole = (token) => {
    if (!token) return '';
    const decoded = jwtDecode(token);
    return decoded.role || '';
};

const ProtectedRoutes = ({ requiredRole }) => {
    const token = localStorage.getItem('TOKEN');
    if (!token) {
        return <Navigate to="/" />;
    }

    const userRole = getUserRole(token);
    if (requiredRole && userRole !== requiredRole) {
        return <Navigate to="/home" />;
    }

    return <Outlet />;
};

export default ProtectedRoutes;