// @ts-nocheck
import React, { useState, useEffect, useRef } from 'react';
import { Play, RotateCcw, FastForward, Pause } from 'lucide-react';
import HamiltonianDisplay from './components/HamiltonianDisplay';
import QuantumCircuit from './components/QuantumCircuit';
import OptimizationPlot from './components/OptimizationPlot';
import { getEnergy } from './lib/vqe';

function App() {
    const [theta, setTheta] = useState(0); // Initial parameter
    const [history, setHistory] = useState<{ step: number, energy: number }[]>([]);
    const [isRunning, setIsRunning] = useState(false);
    const [step, setStep] = useState(0);
    const [speed, setSpeed] = useState(100); // ms per step
    const [minEnergy, setMinEnergy] = useState<number | null>(null);

    // Gradient Descent Parameters
    const LEARNING_RATE = 0.1;

    // Optimization Loop
    const optimizeStep = () => {
        setTheta(prevTheta => {
            // Calculate gradient (finite difference)
            const delta = 0.01;
            const ePlus = getEnergy(prevTheta + delta);
            const eMinus = getEnergy(prevTheta - delta);
            const gradient = (ePlus - eMinus) / (2 * delta);

            // Update theta
            const newTheta = prevTheta - LEARNING_RATE * gradient;

            // Calculate current energy
            const currentEnergy = getEnergy(prevTheta);

            // Update history
            setHistory(prev => {
                const newHistory = [...prev, { step: prev.length, energy: currentEnergy }];
                // Keep history manageable if needed, but for demo < 1000 is fine
                return newHistory;
            });

            // Update min energy found
            setMinEnergy(prev => (prev === null || currentEnergy < prev) ? currentEnergy : prev);

            return newTheta;
        });

        setStep(prev => prev + 1);
    };

    useEffect(() => {
        if (isRunning) {
            const interval = setInterval(() => {
                optimizeStep();
            }, speed);
            return () => clearInterval(interval);
        }
    }, [isRunning, speed]);

    // Stop if converged (simple check: gradient small or max steps)
    // For demo, let's just let it run or stop manually.

    const handleReset = () => {
        setIsRunning(false);
        setTheta(Math.random() * 2 * Math.PI); // Random start
        setHistory([]);
        setStep(0);
        setMinEnergy(null);
    };

    return (
        <div className="min-h-screen bg-slate-950 text-slate-50 p-8 font-sans">
            <header className="mb-8 text-center">
                <h1 className="text-4xl font-bold bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent mb-2">
                    VQE Visual Simulation
                </h1>
                <p className="text-slate-400">
                    Finding the Ground State Energy of Hydrogen (H₂) using Variational Quantum Eigensolver
                </p>
            </header>

            <main className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8">

                {/* Left Column: Physics & Circuit */}
                <div className="space-y-8">
                    <HamiltonianDisplay />
                    <QuantumCircuit theta={theta} />

                    {/* Controls */}
                    <div className="bg-slate-800 p-6 rounded-xl shadow-lg border border-slate-700 flex items-center justify-between">
                        <div className="flex gap-4">
                            <button
                                onClick={() => setIsRunning(!isRunning)}
                                className={`flex items-center gap-2 px-4 py-2 rounded-lg font-semibold transition-colors ${isRunning
                                    ? 'bg-amber-500/20 text-amber-400 hover:bg-amber-500/30'
                                    : 'bg-emerald-500/20 text-emerald-400 hover:bg-emerald-500/30'
                                    }`}
                            >
                                {isRunning ? <><Pause size={20} /> Pause</> : <><Play size={20} /> Start Optimization</>}
                            </button>

                            <button
                                onClick={handleReset}
                                className="flex items-center gap-2 px-4 py-2 rounded-lg font-semibold bg-slate-700 text-slate-300 hover:bg-slate-600 transition-colors"
                            >
                                <RotateCcw size={20} /> Reset
                            </button>
                        </div>

                        <div className="flex items-center gap-2">
                            <span className="text-sm text-slate-400">Speed:</span>
                            <input
                                type="range"
                                min="10"
                                max="500"
                                step="10"
                                value={510 - speed} // Invert so right is faster
                                onChange={(e) => setSpeed(510 - Number(e.target.value))}
                                className="accent-cyan-400"
                            />
                            <FastForward size={16} className="text-slate-400" />
                        </div>
                    </div>
                </div>

                {/* Right Column: Optimization & Results */}
                <div className="space-y-8">
                    <OptimizationPlot history={history} />

                    {/* Results Panel */}
                    <div className="bg-slate-800 p-6 rounded-xl shadow-lg border border-slate-700">
                        <h2 className="text-xl font-semibold mb-4 text-cyan-400">Simulation Results</h2>
                        <div className="grid grid-cols-2 gap-4">
                            <div className="bg-slate-900 p-4 rounded-lg border border-slate-700">
                                <div className="text-slate-400 text-sm mb-1">Current Energy</div>
                                <div className="text-2xl font-mono text-white">
                                    {history.length > 0 ? history[history.length - 1].energy.toFixed(5) : '---'} Ha
                                </div>
                            </div>
                            <div className="bg-slate-900 p-4 rounded-lg border border-slate-700">
                                <div className="text-slate-400 text-sm mb-1">Minimum Found</div>
                                <div className="text-2xl font-mono text-emerald-400">
                                    {minEnergy !== null ? minEnergy.toFixed(5) : '---'} Ha
                                </div>
                            </div>
                            <div className="bg-slate-900 p-4 rounded-lg border border-slate-700">
                                <div className="text-slate-400 text-sm mb-1">Parameter (θ)</div>
                                <div className="text-2xl font-mono text-purple-400">
                                    {theta.toFixed(4)} rad
                                </div>
                            </div>
                            <div className="bg-slate-900 p-4 rounded-lg border border-slate-700">
                                <div className="text-slate-400 text-sm mb-1">Steps</div>
                                <div className="text-2xl font-mono text-slate-200">
                                    {step}
                                </div>
                            </div>
                        </div>

                        {minEnergy !== null && minEnergy < -1.13 && (
                            <div className="mt-4 p-3 bg-emerald-900/30 border border-emerald-800 rounded text-emerald-200 text-sm flex items-center gap-2">
                                <span>✓</span> Converged close to Ground State Energy (-1.137 Ha)
                            </div>
                        )}
                    </div>

                    {/* Educational Flow */}
                    <div className="bg-slate-800 p-6 rounded-xl shadow-lg border border-slate-700">
                        <h3 className="text-lg font-semibold mb-3 text-purple-400">VQE Process Flow</h3>
                        <div className="flex items-center justify-between text-xs sm:text-sm text-slate-300">
                            <div className={`p-2 rounded ${step === 0 ? 'bg-cyan-900/50 border border-cyan-500' : 'opacity-50'}`}>
                                1. Initial Guess
                            </div>
                            <span>→</span>
                            <div className={`p-2 rounded ${isRunning ? 'bg-cyan-900/50 border border-cyan-500' : 'opacity-50'}`}>
                                2. Quantum Circuit
                            </div>
                            <span>→</span>
                            <div className={`p-2 rounded ${isRunning ? 'bg-cyan-900/50 border border-cyan-500' : 'opacity-50'}`}>
                                3. Measurement
                            </div>
                            <span>→</span>
                            <div className={`p-2 rounded ${isRunning ? 'bg-cyan-900/50 border border-cyan-500' : 'opacity-50'}`}>
                                4. Update θ
                            </div>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
}

export default App;
