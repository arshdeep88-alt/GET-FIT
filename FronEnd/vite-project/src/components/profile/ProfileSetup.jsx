import React, { useState } from 'react';

import api from '../../api/api';
import calculateMacros from '../../utils/macroCalculator';

const ProfileSetup = ({ user, onComplete }) => {
    const [formData, setFormData] = useState({
        age: user.age || '',
        gender: user.gender || 'MALE',
        height: user.height || '',
        weight: user.weight || '',
        activityLevel: user.activityLevel || 'MODERATELY_ACTIVE',
        goal: user.goal || 'MAINTENANCE'
    });

    const [macros, setMacros] = useState(null);

    const handleCalculate = () => {
        const calculated = calculateMacros(formData);
        setMacros(calculated);
    };

    const handleSave = async () => {
        try {
            const response = await api.updateProfile(user.id, formData);
            if (response.ok) {
                onComplete({ ...formData, ...macros });
            }
        } catch (err) {
            alert('Error saving profile');
        }
    };

    return (
        <div className="max-w-4xl mx-auto p-6">
            <h2 className="text-3xl font-bold mb-6 text-gray-800">Complete Your Profile</h2>

            <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
                <div className="grid md:grid-cols-2 gap-4">
                    <div>
                        <label className="block text-sm font-medium mb-2">Age</label>
                        <input
                            type="number"
                            className="w-full px-4 py-2 border rounded-lg"
                            value={formData.age}
                            onChange={(e) => setFormData({ ...formData, age: parseInt(e.target.value) })}
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium mb-2">Gender</label>
                        <select
                            className="w-full px-4 py-2 border rounded-lg"
                            value={formData.gender}
                            onChange={(e) => setFormData({ ...formData, gender: e.target.value })}
                        >
                            <option value="MALE">Male</option>
                            <option value="FEMALE">Female</option>
                        </select>
                    </div>

                    <div>
                        <label className="block text-sm font-medium mb-2">Height (cm)</label>
                        <input
                            type="number"
                            className="w-full px-4 py-2 border rounded-lg"
                            value={formData.height}
                            onChange={(e) => setFormData({ ...formData, height: parseFloat(e.target.value) })}
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium mb-2">Weight (kg)</label>
                        <input
                            type="number"
                            className="w-full px-4 py-2 border rounded-lg"
                            value={formData.weight}
                            onChange={(e) => setFormData({ ...formData, weight: parseFloat(e.target.value) })}
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium mb-2">Activity Level</label>
                        <select
                            className="w-full px-4 py-2 border rounded-lg"
                            value={formData.activityLevel}
                            onChange={(e) => setFormData({ ...formData, activityLevel: e.target.value })}
                        >
                            <option value="SEDENTARY">Sedentary</option>
                            <option value="LIGHTLY_ACTIVE">Lightly Active</option>
                            <option value="MODERATELY_ACTIVE">Moderately Active</option>
                            <option value="VERY_ACTIVE">Very Active</option>
                            <option value="EXTREMELY_ACTIVE">Extremely Active</option>
                        </select>
                    </div>

                    <div>
                        <label className="block text-sm font-medium mb-2">Goal</label>
                        <select
                            className="w-full px-4 py-2 border rounded-lg"
                            value={formData.goal}
                            onChange={(e) => setFormData({ ...formData, goal: e.target.value })}
                        >
                            <option value="FAT_LOSS">Fat Loss</option>
                            <option value="MAINTENANCE">Maintenance</option>
                            <option value="MUSCLE_GAIN">Muscle Gain</option>
                        </select>
                    </div>
                </div>

                <button
                    onClick={handleCalculate}
                    className="mt-6 bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition"
                >
                    Calculate Macros
                </button>
            </div>

            {macros && (
                <div className="bg-gradient-to-r from-green-500 to-blue-500 rounded-xl shadow-lg p-6 text-white">
                    <h3 className="text-2xl font-bold mb-4">Your Results</h3>
                    <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                        <div>
                            <div className="text-3xl font-bold">{macros.bmr}</div>
                            <div className="text-sm opacity-90">BMR</div>
                        </div>
                        <div>
                            <div className="text-3xl font-bold">{macros.tdee}</div>
                            <div className="text-sm opacity-90">TDEE</div>
                        </div>
                        <div>
                            <div className="text-3xl font-bold">{macros.calories}</div>
                            <div className="text-sm opacity-90">Calories</div>
                        </div>
                        <div>
                            <div className="text-3xl font-bold">{macros.protein}g</div>
                            <div className="text-sm opacity-90">Protein</div>
                        </div>
                        <div>
                            <div className="text-3xl font-bold">{macros.carbs}g / {macros.fats}g</div>
                            <div className="text-sm opacity-90">Carbs / Fats</div>
                        </div>
                    </div>

                    <button
                        onClick={handleSave}
                        className="mt-6 bg-white text-blue-600 px-8 py-3 rounded-lg hover:bg-gray-100 transition font-semibold"
                    >
                        Save Profile
                    </button>
                </div>
            )}
        </div>
    );
};

export default ProfileSetup;