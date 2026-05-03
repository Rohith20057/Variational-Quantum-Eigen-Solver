// @ts-nocheck
import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine } from 'recharts';

const OptimizationPlot = ({ history }) => {
    // history is array of { step, energy }
    const GROUND_STATE_ENERGY = -1.137;

    return (
        <div className="bg-slate-800 p-6 rounded-xl shadow-lg border border-slate-700 h-96 flex flex-col">
            <h2 className="text-xl font-semibold mb-4 text-cyan-400">Optimization Progress</h2>
            <div className="flex-grow w-full">
                <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={history}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                        <XAxis
                            dataKey="step"
                            stroke="#94a3b8"
                            label={{ value: 'Step', position: 'insideBottomRight', offset: -5, fill: '#94a3b8' }}
                        />
                        <YAxis
                            stroke="#94a3b8"
                            domain={['auto', 'auto']}
                            label={{ value: 'Energy (Ha)', angle: -90, position: 'insideLeft', fill: '#94a3b8' }}
                        />
                        <Tooltip
                            contentStyle={{ backgroundColor: '#1e293b', borderColor: '#334155', color: '#f8fafc' }}
                            itemStyle={{ color: '#22d3ee' }}
                            formatter={(value) => Number(value).toFixed(5)}
                        />
                        <ReferenceLine y={GROUND_STATE_ENERGY} stroke="#10b981" strokeDasharray="3 3" label={{ value: 'Ground State', fill: '#10b981', position: 'insideTopLeft' }} />
                        <Line
                            type="monotone"
                            dataKey="energy"
                            stroke="#22d3ee"
                            strokeWidth={2}
                            dot={false}
                            activeDot={{ r: 6 }}
                            isAnimationActive={false} // Disable internal animation for smoother real-time updates
                        />
                    </LineChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
};

export default OptimizationPlot;
