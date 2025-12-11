import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';

interface GaugeChartProps {
    value: number;
    label: string;
    subLabel?: string;
    color?: string;
}

const GaugeChart: React.FC<GaugeChartProps> = ({ value, label, subLabel, color = "#10B981" }) => {
    // 270-degree gauge (225 to -45)
    // Range is 270 degrees.
    const startAngle = 225;
    const endAngle = -45;

    // Outer rim data (Thresholds) - Fixed distribution for visual effect
    const outerData = [
        { name: 'Safe', value: 70, color: '#10B981' },    // Green
        { name: 'Warning', value: 20, color: '#F59E0B' }, // Orange
        { name: 'Critical', value: 10, color: '#EF4444' },// Red
    ];

    // Inner value data
    // Scale value to 100 max
    const normalizedValue = Math.min(Math.max(value, 0), 100);
    const innerData = [
        { name: 'Value', value: normalizedValue },
        { name: 'Remaining', value: 100 - normalizedValue },
    ];

    return (
        <div className="flex flex-col items-center justify-center p-3 bg-white rounded-lg border border-gray-200 shadow-sm h-full relative">
            <h3 className="text-gray-900 text-xs font-bold mb-2 z-10">{label}</h3>

            <div className="relative w-full h-40 flex items-center justify-center">
                <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                        {/* Outer Ring (Thresholds) - Pushed further out */}
                        <Pie
                            data={outerData}
                            cx="50%"
                            cy="60%"
                            startAngle={startAngle}
                            endAngle={endAngle}
                            innerRadius="88%"
                            outerRadius="95%"
                            dataKey="value"
                            stroke="none"
                            paddingAngle={2}
                        >
                            {outerData.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={entry.color} />
                            ))}
                        </Pie>

                        {/* Inner Ring (Background Track) - Made wider */}
                        <Pie
                            data={[{ value: 100 }]}
                            cx="50%"
                            cy="60%"
                            startAngle={startAngle}
                            endAngle={endAngle}
                            innerRadius="65%"
                            outerRadius="85%"
                            dataKey="value"
                            stroke="none"
                            isAnimationActive={false}
                        >
                            <Cell fill="#f3f4f6" />
                        </Pie>

                        {/* Inner Ring (Actual Value) */}
                        <Pie
                            data={innerData}
                            cx="50%"
                            cy="60%"
                            startAngle={startAngle}
                            endAngle={endAngle}
                            innerRadius="65%"
                            outerRadius="85%"
                            dataKey="value"
                            stroke="none"
                            cornerRadius={4}
                        >
                            <Cell key="value" fill="#10B981" />
                            <Cell key="remaining" fill="transparent" />
                        </Pie>
                    </PieChart>
                </ResponsiveContainer>

                {/* Metric Value Center */}
                <div className="absolute top-[55%] left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-center flex flex-col items-center">
                    <span className="text-2xl font-black text-gray-900 tracking-tighter tabular-nums">
                        {value}%
                    </span>
                    {subLabel && (
                        <span className="text-xs font-semibold text-gray-500 mt-1 whitespace-nowrap">{subLabel}</span>
                    )}
                </div>
            </div>




        </div>
    );
};

export default GaugeChart;
