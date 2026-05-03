// @ts-nocheck
import React from 'react';
import { motion } from 'framer-motion';
import Latex from './Latex';

const QuantumCircuit = ({ theta }) => {
    // Theta is in radians. Let's display it in degrees or just radians.
    // Visualizing the rotation on the Bloch sphere or just the gate parameter.

    return (
        <div className="bg-slate-800 p-6 rounded-xl shadow-lg border border-slate-700">
            <h2 className="text-xl font-semibold mb-6 text-cyan-400">Ansatz Circuit (Trial State)</h2>

            <div className="relative h-48 w-full bg-slate-900 rounded-lg border border-slate-700 flex items-center justify-center overflow-hidden">
                {/* Circuit Lines */}
                <div className="absolute w-full flex flex-col gap-16 px-12">
                    {/* Qubit 0 */}
                    <div className="relative flex items-center">
                        <span className="text-slate-400 font-mono mr-4">|0⟩</span>
                        <div className="h-0.5 bg-slate-600 flex-grow relative">
                            {/* RY Gate */}
                            <div className="absolute left-1/4 top-1/2 -translate-y-1/2 -translate-x-1/2 w-16 h-16 bg-cyan-600 rounded flex items-center justify-center text-white font-bold shadow-lg z-10 border border-cyan-400">
                                <div className="flex flex-col items-center">
                                    <span>RY</span>
                                    <span className="text-xs text-cyan-200">
                                        <Latex>{`\\theta`}</Latex>
                                    </span>
                                </div>
                            </div>

                            {/* Control Dot for CNOT */}
                            <div className="absolute left-2/3 top-1/2 -translate-y-1/2 -translate-x-1/2 w-4 h-4 bg-purple-500 rounded-full z-10"></div>

                            {/* Connection to Target */}
                            <div className="absolute left-2/3 top-0 w-0.5 h-20 bg-purple-500"></div>
                        </div>
                        <span className="text-slate-400 font-mono ml-4">M</span>
                    </div>

                    {/* Qubit 1 */}
                    <div className="relative flex items-center">
                        <span className="text-slate-400 font-mono mr-4">|1⟩</span>
                        <div className="h-0.5 bg-slate-600 flex-grow relative">
                            {/* Target X for CNOT */}
                            <div className="absolute left-2/3 top-1/2 -translate-y-1/2 -translate-x-1/2 w-8 h-8 rounded-full border-2 border-purple-500 bg-slate-900 z-10 flex items-center justify-center text-purple-500 font-bold text-xl">
                                +
                            </div>
                        </div>
                        <span className="text-slate-400 font-mono ml-4">M</span>
                    </div>
                </div>

                {/* Parameter Display Overlay */}
                <motion.div
                    className="absolute top-4 right-4 bg-slate-800/90 p-2 rounded border border-slate-600 text-sm"
                    animate={{ scale: [1, 1.05, 1] }}
                    key={theta} // Re-animate on change
                    transition={{ duration: 0.2 }}
                >
                    <span className="text-cyan-400 font-mono">
                        θ = {theta.toFixed(3)}
                    </span>
                </motion.div>
            </div>

            <p className="mt-4 text-slate-400 text-sm">
                The circuit prepares the state <Latex>{`|\\Psi(\\theta)\\rangle`}</Latex>.
                We adjust <Latex>{`\\theta`}</Latex> to minimize energy.
            </p>
        </div>
    );
};

export default QuantumCircuit;
