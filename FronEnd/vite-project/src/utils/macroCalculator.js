import React from 'react';

const calculateMacros = (userData) => {
    const { age, gender, height, weight, activityLevel, goal } = userData;

    let bmr;
    if (gender === 'MALE') {
        bmr = 10 * weight + 6.25 * height - 5 * age + 5;
    } else {
        bmr = 10 * weight + 6.25 * height - 5 * age - 161;
    }

    const activityMultipliers = {
        SEDENTARY: 1.2,
        LIGHTLY_ACTIVE: 1.375,
        MODERATELY_ACTIVE: 1.55,
        VERY_ACTIVE: 1.725,
        EXTREMELY_ACTIVE: 1.9
    };

    const tdee = bmr * activityMultipliers[activityLevel];

    let calories;
    if (goal === 'FAT_LOSS') calories = tdee - 500;
    else if (goal === 'MUSCLE_GAIN') calories = tdee + 300;
    else calories = tdee;

    const protein = (weight * 2.2).toFixed(0);
    const fats = ((calories * 0.25) / 9).toFixed(0);
    const carbs = ((calories - (protein * 4) - (fats * 9)) / 4).toFixed(0);

    return {
        bmr: Math.round(bmr),
        tdee: Math.round(tdee),
        calories: Math.round(calories),
        protein: parseInt(protein),
        carbs: parseInt(carbs),
        fats: parseInt(fats)
    };
};

export default calculateMacros;