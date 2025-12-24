import React, { useState, useEffect } from 'react';
import { User, LogOut, Activity, BarChart3, TrendingUp, Plus, Edit, Trash2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import api from '../../api/api';
import calculateMacros from '../../utils/macroCalculator';


const Dashboard = ({ user, onLogout }) => {
    const [dietPlans, setDietPlans] = useState([]);
    const [showCreatePlan, setShowCreatePlan] = useState(false);
    const [editingPlan, setEditingPlan] = useState(null);
    const navigate = useNavigate();
    const [planForm, setPlanForm] = useState({
        name: '',
        description: '',
        meals: ''
    });

    useEffect(() => {
        loadDietPlans();
    }, []);

    const loadDietPlans = async () => {
        try {
            const response = await api.getDietPlans(user.id);
            const data = await response.json();
            setDietPlans(data);
        } catch (err) {
            console.error('Error loading diet plans');
        }
    };

    const handleCreatePlan = async () => {
        try {
            const response = await api.createDietPlan({
                ...planForm,
                userId: user.id
            });
            if (response.ok) {
                loadDietPlans();
                setShowCreatePlan(false);
                setPlanForm({ name: '', description: '', meals: '' });
            }
        } catch (err) {
            alert('Error creating plan');
        }
    };

    const handleUpdatePlan = async () => {
        try {
            const response = await api.updateDietPlan(editingPlan.id, planForm);
            if (response.ok) {
                loadDietPlans();
                setEditingPlan(null);
                setPlanForm({ name: '', description: '', meals: '' });
            }
        } catch (err) {
            alert('Error updating plan');
        }
    };

    const handleDeletePlan = async (id) => {
        if (confirm('Delete this diet plan?')) {
            try {
                await api.deleteDietPlan(id);
                loadDietPlans();
            } catch (err) {
                alert('Error deleting plan');
            }
        }
    };

    const handleLogout = () => {
        onLogout();
        navigate('/login');
    };

    const macros = user.age ? calculateMacros(user) : null;

    return (
        <div className="min-h-screen bg-gray-50">
            <nav className="bg-white shadow-md">
                <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
                    <div className="flex items-center">
                        <Activity className="w-8 h-8 text-cyan-400 mr-2" />
                        <h1
                            onClick={() => navigate('/')}
                            className="cursor-pointer text-2xl font-bold text-gray-800 hover:text-cyan-500 transition"
                        >
                            GetFit Dashboard
                        </h1>

                    </div>
                    <button
                        onClick={handleLogout}
                        className="flex items-center text-red-600 hover:text-red-700"
                    >
                        <LogOut className="w-5 h-5 mr-1" />
                        Logout
                    </button>
                </div>
            </nav>

            <div className="max-w-7xl mx-auto p-6">
                <div className="grid md:grid-cols-3 gap-6 mb-8">
                    <div className="bg-white rounded-xl shadow-lg p-6">
                        <div className="flex items-center mb-4">
                            <User className="w-8 h-8 text-blue-600 mr-2" />
                            <h3 className="text-xl font-bold">Profile</h3>
                        </div>
                        <div className="space-y-2 text-sm">
                            <p><strong>Name:</strong> {user.name}</p>
                            <p><strong>Email:</strong> {user.email}</p>
                            {user.age && <p><strong>Age:</strong> {user.age} years</p>}
                            {user.weight && <p><strong>Weight:</strong> {user.weight} kg</p>}
                        </div>
                    </div>

                    {macros && (
                        <>
                            <div className="bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl shadow-lg p-6 text-white">
                                <div className="flex items-center mb-4">
                                    <BarChart3 className="w-8 h-8 mr-2" />
                                    <h3 className="text-xl font-bold">Daily Target</h3>
                                </div>
                                <div className="text-3xl font-bold mb-2">{macros.calories}</div>
                                <div className="text-sm opacity-90">Calories per day</div>
                            </div>

                            <div className="bg-gradient-to-br from-green-500 to-teal-500 rounded-xl shadow-lg p-6 text-white">
                                <div className="flex items-center mb-4">
                                    <TrendingUp className="w-8 h-8 mr-2" />
                                    <h3 className="text-xl font-bold">Macros</h3>
                                </div>
                                <div className="space-y-1">
                                    <p className="text-lg"><strong>{macros.protein}g</strong> Protein</p>
                                    <p className="text-lg"><strong>{macros.carbs}g</strong> Carbs</p>
                                    <p className="text-lg"><strong>{macros.fats}g</strong> Fats</p>
                                </div>
                            </div>
                        </>
                    )}
                </div>

                <div className="bg-white rounded-xl shadow-lg p-6">
                    <div className="flex justify-between items-center mb-6">
                        <h3 className="text-2xl font-bold">My Diet Plans</h3>
                        <button
                            onClick={() => setShowCreatePlan(true)}
                            className="flex items-center bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
                        >
                            <Plus className="w-5 h-5 mr-1" />
                            Create Plan
                        </button>
                    </div>

                    {(showCreatePlan || editingPlan) && (
                        <div className="mb-6 p-4 bg-gray-50 rounded-lg">
                            <h4 className="font-bold mb-4">{editingPlan ? 'Edit Plan' : 'New Plan'}</h4>
                            <div className="space-y-3">
                                <input
                                    type="text"
                                    placeholder="Plan Name"
                                    className="w-full px-4 py-2 border rounded-lg"
                                    value={planForm.name}
                                    onChange={(e) => setPlanForm({ ...planForm, name: e.target.value })}
                                />
                                <textarea
                                    placeholder="Description"
                                    className="w-full px-4 py-2 border rounded-lg"
                                    rows="2"
                                    value={planForm.description}
                                    onChange={(e) => setPlanForm({ ...planForm, description: e.target.value })}
                                />
                                <textarea
                                    placeholder="Meals (one per line)"
                                    className="w-full px-4 py-2 border rounded-lg"
                                    rows="4"
                                    value={planForm.meals}
                                    onChange={(e) => setPlanForm({ ...planForm, meals: e.target.value })}
                                />
                                <div className="flex gap-2">
                                    <button
                                        onClick={editingPlan ? handleUpdatePlan : handleCreatePlan}
                                        className="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700"
                                    >
                                        {editingPlan ? 'Update' : 'Create'}
                                    </button>
                                    <button
                                        onClick={() => {
                                            setShowCreatePlan(false);
                                            setEditingPlan(null);
                                            setPlanForm({ name: '', description: '', meals: '' });
                                        }}
                                        className="bg-gray-500 text-white px-6 py-2 rounded-lg hover:bg-gray-600"
                                    >
                                        Cancel
                                    </button>
                                </div>
                            </div>
                        </div>
                    )}

                    <div className="space-y-4">
                        {dietPlans.map((plan) => (
                            <div key={plan.id} className="border rounded-lg p-4 hover:shadow-md transition">
                                <div className="flex justify-between items-start mb-2">
                                    <div>
                                        <h4 className="text-xl font-bold text-gray-800">{plan.name}</h4>
                                        <p className="text-gray-600 text-sm">{plan.description}</p>
                                    </div>
                                    <div className="flex gap-2">
                                        <button
                                            onClick={() => {
                                                setEditingPlan(plan);
                                                setPlanForm({
                                                    name: plan.name,
                                                    description: plan.description,
                                                    meals: plan.meals
                                                });
                                            }}
                                            className="text-blue-600 hover:text-blue-700"
                                        >
                                            <Edit className="w-5 h-5" />
                                        </button>
                                        <button
                                            onClick={() => handleDeletePlan(plan.id)}
                                            className="text-red-600 hover:text-red-700"
                                        >
                                            <Trash2 className="w-5 h-5" />
                                        </button>
                                    </div>
                                </div>
                                <div className="text-sm text-gray-700 whitespace-pre-line">{plan.meals}</div>
                            </div>
                        ))}

                        {dietPlans.length === 0 && (
                            <p className="text-center text-gray-500 py-8">No diet plans yet. Create your first one!</p>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};
export default Dashboard;