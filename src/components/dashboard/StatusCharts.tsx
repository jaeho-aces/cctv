import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';

const serverData = [
    { name: '정상', value: 32, color: '#10B981' },
    { name: '장애', value: 5, color: '#EF4444' },
    { name: '유휴', value: 10, color: '#F59E0B' },
];

const cameraData = [
    { name: '정상', value: 157, color: '#10B981' },
    { name: '장애', value: 32, color: '#EF4444' },
];

const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
        return (
            <div className="bg-slate-800 border border-slate-700 px-3 py-2 rounded-lg shadow-md">
                <p className="text-slate-200 m-0 text-sm">
                    {`${payload[0].name}: ${payload[0].value}`}
                </p>
            </div>
        );
    }
    return null;
};

const ChartCard = ({ title, data, total }: { title: string, data: any[], total: number }) => (
    <div className="server-card flex-1 min-w-[300px] flex !flex-row items-center justify-center p-6 !gap-20">
        <div className="w-auto">
            <h3 className="text-lg font-semibold text-slate-900 mb-2">{title}</h3>
            <div className="text-3xl font-bold text-slate-900">
                {total}
                <span className="text-sm text-slate-500 ml-2 font-normal">Total</span>
            </div>
            <div className="mt-4 flex flex-col gap-2">
                {data.map((item, index) => (
                    <div key={index} className="flex items-center gap-2 text-sm text-slate-600">
                        <div className="w-2 h-2 rounded-full" style={{ backgroundColor: item.color }}></div>
                        <span>{item.name}</span>
                        <span className="ml-auto font-medium text-slate-900">{item.value}</span>
                    </div>
                ))}
            </div>
        </div>
        <div className="w-40 h-40">
            <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                    <Pie
                        data={data}
                        cx="50%"
                        cy="50%"
                        innerRadius={50}
                        outerRadius={70}
                        paddingAngle={5}
                        dataKey="value"
                        stroke="none"
                    >
                        {data.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                    </Pie>
                    <Tooltip content={<CustomTooltip />} />
                </PieChart>
            </ResponsiveContainer>
        </div>
    </div>
);

const StatusCharts: React.FC = () => {
    const totalServers = serverData.reduce((acc, curr) => acc + curr.value, 0);
    const totalCameras = cameraData.reduce((acc, curr) => acc + curr.value, 0);

    return (
        <div className="flex gap-6 mb-6">
            <ChartCard title="서버 상태" data={serverData} total={totalServers} />
            <ChartCard title="카메라 상태" data={cameraData} total={totalCameras} />
        </div>
    );
};

export default StatusCharts;
