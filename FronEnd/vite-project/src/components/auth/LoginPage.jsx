import React, { useState } from 'react';
import { Activity } from 'lucide-react';
import api from '../../api/api';

const LoginPage = ({ onLogin }) => {
    const [isLogin, setIsLogin] = useState(true);

    const [formData, setFormData] = useState({
        email: '',
        password: '',
        name: '',
        role: 'USER'
    });

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const response = isLogin
                ? await api.login({
                    email: formData.email,
                    password: formData.password
                })
                : await api.register(formData);

            const data = await response.json();

            if (response.ok) {
                // ✅ ONLY update auth state
                onLogin(data);
            } else {
                alert(data.message || 'Error occurred');
            }
        } catch (error) {
            alert('Connection error. Make sure backend is running.');
        }
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-900 via-indigo-900 to-indigo-700 flex items-center justify-center px-4">

            <div className="bg-white/95 backdrop-blur rounded-2xl shadow-2xl p-8 w-full max-w-md">

                {/* Logo */}
                <div className="flex flex-col items-center mb-8">
                    <Activity className="w-12 h-12 text-cyan-500 mb-2" />
                    <h1 className="text-3xl font-extrabold text-gray-900 tracking-wide">
                        GetFit
                    </h1>
                    <p className="text-sm text-gray-500 mt-1">
                        Train smart. Eat better.
                    </p>
                </div>

                {/* Toggle */}
                <div className="flex mb-6 bg-gray-100 rounded-xl p-1">
                    <button
                        onClick={() => setIsLogin(true)}
                        className={`flex-1 py-2 rounded-lg font-semibold transition
                            ${isLogin
                                ? 'bg-white text-cyan-500 shadow'
                                : 'text-gray-500 hover:text-gray-700'}`}
                    >
                        Login
                    </button>
                    <button
                        onClick={() => setIsLogin(false)}
                        className={`flex-1 py-2 rounded-lg font-semibold transition
                            ${!isLogin
                                ? 'bg-white text-cyan-500 shadow'
                                : 'text-gray-500 hover:text-gray-700'}`}
                    >
                        Register
                    </button>
                </div>

                {/* Form */}
                <form onSubmit={handleSubmit} className="space-y-4">

                    {!isLogin && (
                        <input
                            type="text"
                            placeholder="Full Name"
                            required
                            className="w-full px-4 py-3 rounded-lg border border-gray-300
                                       focus:outline-none focus:ring-2 focus:ring-cyan-500"
                            value={formData.name}
                            onChange={(e) =>
                                setFormData({ ...formData, name: e.target.value })
                            }
                        />
                    )}

                    <input
                        type="email"
                        placeholder="Email address"
                        required
                        className="w-full px-4 py-3 rounded-lg border border-gray-300
                                   focus:outline-none focus:ring-2 focus:ring-cyan-500"
                        value={formData.email}
                        onChange={(e) =>
                            setFormData({ ...formData, email: e.target.value })
                        }
                    />

                    <input
                        type="password"
                        placeholder="Password"
                        required
                        className="w-full px-4 py-3 rounded-lg border border-gray-300
                                   focus:outline-none focus:ring-2 focus:ring-cyan-500"
                        value={formData.password}
                        onChange={(e) =>
                            setFormData({ ...formData, password: e.target.value })
                        }
                    />

                    {!isLogin && (
                        <select
                            className="w-full px-4 py-3 rounded-lg border border-gray-300
                                       focus:outline-none focus:ring-2 focus:ring-cyan-500"
                            value={formData.role}
                            onChange={(e) =>
                                setFormData({ ...formData, role: e.target.value })
                            }
                        >
                            <option value="USER">User</option>
                        </select>
                    )}

                    <button
                        type="submit"
                        className="w-full bg-cyan-500 hover:bg-cyan-400 text-white
                                   py-3 rounded-lg font-bold text-lg transition shadow-md"
                    >
                        {isLogin ? 'Login' : 'Create Account'}
                    </button>
                </form>

                <p className="text-center text-gray-500 text-sm mt-6">
                    {isLogin
                        ? 'New here? Switch to Register.'
                        : 'Already have an account? Switch to Login.'}
                </p>
            </div>
        </div>
    );
};

export default LoginPage;
