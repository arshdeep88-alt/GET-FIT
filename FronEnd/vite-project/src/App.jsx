import React, { useState, useEffect } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';

import HomePage from './pages/HomePage';
import LoginPage from './components/auth/LoginPage';
import ProfileSetup from './components/profile/ProfileSetup';
import Dashboard from './components/dashboard/Dashboard';
import AdminPanel from './components/admin/AdminPanel';

export default function App() {
    const [currentUser, setCurrentUser] = useState(null);
    const [profileComplete, setProfileComplete] = useState(false);

    // ✅ persist auth state (important)
    useEffect(() => {
        const user = JSON.parse(localStorage.getItem('user'));
        const completed = localStorage.getItem('profileComplete') === 'true';

        if (user) {
            setCurrentUser(user);
            setProfileComplete(completed);
        }
    }, []);

    const handleLogin = (user) => {
        setCurrentUser(user);
        localStorage.setItem('user', JSON.stringify(user));
    };

    const handleProfileComplete = () => {
        setProfileComplete(true);
        localStorage.setItem('profileComplete', 'true');
    };

    const handleLogout = () => {
        setCurrentUser(null);
        setProfileComplete(false);
        localStorage.clear();
    };

    return (
        <Routes>

            {/* HOME */}
            <Route
                path="/"
                element={
                    !currentUser
                        ? <HomePage />
                        : currentUser.role === "ADMIN"
                            ? <Navigate to="/admin" />
                            : profileComplete
                                ? <Navigate to="/dashboard" />
                                : <Navigate to="/profile-setup" />
                }
            />

            {/* LOGIN */}
            <Route
                path="/login"
                element={
                    !currentUser
                        ? <LoginPage onLogin={handleLogin} />
                        : currentUser.role === "ADMIN"
                            ? <Navigate to="/admin" />
                            : profileComplete
                                ? <Navigate to="/dashboard" />
                                : <Navigate to="/profile-setup" />
                }
            />

            {/* PROFILE SETUP */}
            <Route
                path="/profile-setup"
                element={
                    currentUser && !profileComplete
                        ? (
                            <ProfileSetup
                                user={currentUser}
                                onComplete={handleProfileComplete}
                            />
                        )
                        : <Navigate to="/dashboard" />
                }
            />

            {/* DASHBOARD */}
            <Route
                path="/dashboard"
                element={
                    currentUser && profileComplete
                        ? (
                            <Dashboard
                                user={currentUser}
                                onLogout={handleLogout}
                            />
                        )
                        : <Navigate to="/login" />
                }
            />

            {/* ADMIN */}
            <Route
                path="/admin"
                element={
                    currentUser?.role === "ADMIN"
                        ? <AdminPanel onLogout={handleLogout} />
                        : <Navigate to="/login" />
                }
            />

            {/* FALLBACK */}
            <Route path="*" element={<Navigate to="/" />} />

        </Routes>
    );
}