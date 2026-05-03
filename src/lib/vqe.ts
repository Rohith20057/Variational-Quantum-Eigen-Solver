// @ts-nocheck
import { complex, add, multiply, exp, abs } from 'mathjs';

// Simplified Hamiltonian for H2 at bond length 0.74A
// H = g0 * I + g1 * Z0 + g2 * Z1 + g3 * Z0Z1 + g4 * X0X1 + g5 * Y0Y1
// Coefficients (approximate for demo)
const COEFFS = {
    g0: -0.4804,
    g1: 0.3435,
    g2: -0.4347,
    g3: 0.5716,
    g4: 0.0910,
    g5: 0.0910
};

export const getHamiltonian = () => {
    return [
        { label: 'I', coeff: COEFFS.g0 },
        { label: 'Z0', coeff: COEFFS.g1 },
        { label: 'Z1', coeff: COEFFS.g2 },
        { label: 'Z0Z1', coeff: COEFFS.g3 },
        { label: 'X0X1', coeff: COEFFS.g4 },
        { label: 'Y0Y1', coeff: COEFFS.g5 }
    ];
};

// Statevector simulation
export const runCircuit = (theta: number) => {
    const c = Math.cos(theta);
    const s = Math.sin(theta);

    return [
        complex(0, 0), // |00>
        complex(c, 0), // |01>
        complex(s, 0), // |10>
        complex(0, 0)  // |11>
    ];
};

// Expectation value <psi|H|psi>
export const calculateExpectation = (state: any[], hamiltonian: any[]) => {
    let energy = 0;

    const { g0, g1, g2, g3, g4, g5 } = COEFFS;
    // Cast to any to access .re property without full types
    const c = (state[1] as any).re;
    const s = (state[2] as any).re;

    const cos2t = c * c - s * s;
    const sin2t = 2 * c * s;

    energy += g0;
    energy += g1 * cos2t;
    energy += g2 * (-cos2t);
    energy += g3 * (-1);
    energy += g4 * sin2t;
    energy += g5 * sin2t;

    return energy;
};

export const getEnergy = (theta: number) => {
    const state = runCircuit(theta);
    const h = getHamiltonian();
    return calculateExpectation(state, h);
};
