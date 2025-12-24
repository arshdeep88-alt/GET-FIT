import React from "react";
import { useNavigate } from "react-router-dom";
import { Activity, TrendingUp, BarChart3, User, ArrowRight } from "lucide-react";

const HomePage = () => {
    const navigate = useNavigate();

    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-900 via-indigo-900 to-indigo-700 text-white">

            {/* Navbar */}
            <nav className="flex justify-between items-center px-8 py-6">
                <div className="flex items-center gap-2">
                    <Activity className="w-9 h-9 text-cyan-400" />
                    <h1 className="text-2xl font-bold tracking-wide">GetFit</h1>
                </div>

                <button
                    onClick={() => navigate('/login')}
                    className="bg-cyan-500 hover:bg-cyan-400 text-gray-900 px-5 py-2 rounded-lg font-semibold transition"
                >
                    Login / Register
                </button>
            </nav>

            {/* Hero Section */}
            <section className="max-w-6xl mx-auto px-6 py-24 text-center">
                <h2 className="text-4xl md:text-5xl font-extrabold mb-6 leading-tight">
                    Your Fitness.{" "}
                    <span className="text-cyan-400">Your Control.</span>
                </h2>

                <p className="text-lg md:text-xl text-gray-200 max-w-3xl mx-auto mb-12">
                    Calculate calories, track macros, create diet plans and transform
                    your lifestyle with <span className="font-semibold text-white">GetFit</span>.
                </p>

                <button
                    onClick={() => navigate('/login')}
                    className="inline-flex items-center gap-2 bg-white text-indigo-900 px-8 py-4 rounded-xl font-bold text-lg hover:bg-gray-100 transition shadow-lg"
                >
                    Get Started
                    <ArrowRight className="w-5 h-5" />
                </button>
            </section>

            {/* Features Section */}
            <section className="bg-gray-100 text-gray-800 rounded-t-3xl py-20">
                <div className="max-w-6xl mx-auto px-6">
                    <h3 className="text-3xl font-bold text-center mb-14 text-gray-900">
                        Why Choose GetFit?
                    </h3>

                    <div className="grid md:grid-cols-3 gap-10">
                        {/* Feature 1 */}
                        <div className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-2xl transition">
                            <BarChart3 className="w-10 h-10 text-indigo-600 mb-4" />
                            <h4 className="text-xl font-bold mb-2">
                                Smart Calorie Calculator
                            </h4>
                            <p className="text-gray-600">
                                Automatically calculate BMR, TDEE and daily calories based on
                                your body and goals.
                            </p>
                        </div>

                        {/* Feature 2 */}
                        <div className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-2xl transition">
                            <TrendingUp className="w-10 h-10 text-cyan-600 mb-4" />
                            <h4 className="text-xl font-bold mb-2">
                                Macro Tracking
                            </h4>
                            <p className="text-gray-600">
                                Get precise protein, carbs and fats targets for fat loss,
                                maintenance or muscle gain.
                            </p>
                        </div>

                        {/* Feature 3 */}
                        <div className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-2xl transition">
                            <User className="w-10 h-10 text-emerald-600 mb-4" />
                            <h4 className="text-xl font-bold mb-2">
                                Personal Diet Plans
                            </h4>
                            <p className="text-gray-600">
                                Create, edit and manage your own diet plans in one simple
                                dashboard.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="bg-gray-950 text-gray-400 text-center py-6">
                © {new Date().getFullYear()} GetFit. All rights reserved.
            </footer>
        </div>
    );
};

export default HomePage;
