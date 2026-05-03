// @ts-nocheck
import React from 'react';
import Latex from './Latex';
import { getHamiltonian } from '../lib/vqe';

const HamiltonianDisplay = () => {
    const terms = getHamiltonian();

    // Construct the LaTeX string
    // H = g0 I + g1 Z_0 + ...
    const latexString = "H = " + terms.map(term => {
        const sign = term.coeff >= 0 ? "+" : "-";
        const val = Math.abs(term.coeff).toFixed(4);
        const label = term.label
            .replace("Z0", "Z_0")
            .replace("Z1", "Z_1")
            .replace("X0", "X_0")
            .replace("X1", "X_1")
            .replace("Y0", "Y_0")
            .replace("Y1", "Y_1");
        return `${sign} ${val} \\cdot ${label}`;
    }).join(" ");

    return (
        <div className="bg-slate-800 p-6 rounded-xl shadow-lg border border-slate-700">
            <h2 className="text-xl font-semibold mb-4 text-cyan-400">Hamiltonian Representation</h2>
            <div className="text-lg overflow-x-auto p-4 bg-slate-900 rounded-lg border border-slate-700">
                <Latex>{latexString}</Latex>
            </div>
            <p className="mt-4 text-slate-400 text-sm">
                The Hamiltonian represents the total energy of the Hydrogen molecule.
                We map it to qubits using Pauli matrices (X, Y, Z).
            </p>
        </div>
    );
};

export default HamiltonianDisplay;
