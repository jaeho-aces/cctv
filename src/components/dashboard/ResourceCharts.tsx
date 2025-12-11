import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';

const StyledGauge = ({ value, total, color, label }: { value: number, total: number, color: string, label: string }) => {

    const data = [
        { name: 'Used', value: value, fill: color },
        { name: 'Remaining', value: total - value, fill: '#e2e8f0' } // Light Grey track for Light Theme
    ];

    return (
        <div className="flex flex-col items-center">
            {/* Using w-40 h-40 (160px) to comfortably fit outerRadius 70 (140px diameter) */}
            <div className="relative w-40 h-40">
                <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                        <Pie
                            data={data}
                            cx="50%"
                            cy="50%"
                            innerRadius={50}
                            outerRadius={70}
                            paddingAngle={5}
                            startAngle={90}
                            endAngle={-270}
                            dataKey="value"
                            stroke="none"
                        >
                            {data.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={entry.fill} />
                            ))}
                        </Pie>
                    </PieChart>
                </ResponsiveContainer>
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-10">
                    <span className="text-xl font-bold text-slate-900">
                        {value}/{total}
                    </span>
                </div>
            </div>
            {/* Black font for label as requested for Light Mode */}
            <div className="mt-3 text-sm font-bold text-slate-900">{label}</div>
        </div>
    );
}

const ResourceCharts: React.FC = () => {
    // Light Theme Card Style
    const cardClass = "bg-white border border-slate-200 rounded-lg p-3 flex flex-col h-full shadow-sm";
    // Light Theme Title Style
    const titleClass = "bg-slate-100 text-slate-900 text-center font-bold py-1 mx-2 mt-2 rounded mb-4";

    return (
        <div className="grid grid-cols-2 gap-6 h-full mt-4">
            {/* Kimcheon */}
            <div className={cardClass}>
                <div className={titleClass}>
                    김천 본사
                </div>
                <div className="flex flex-1 items-center justify-center gap-8 py-4">
                    <StyledGauge value={20} total={40} color="#10b981" label="영상 변환/분배 서버" />
                    <StyledGauge value={10} total={20} color="#f59e0b" label="미디어 서버" />
                </div>
            </div>

            {/* Traffic Center */}
            <div className={cardClass}>
                <div className={titleClass}>
                    교통 센터
                </div>
                <div className="flex flex-1 items-center justify-center gap-8 py-4">
                    <StyledGauge value={19} total={40} color="#10b981" label="영상 변환/분배 서버" />
                    <StyledGauge value={10} total={20} color="#f59e0b" label="미디어 서버" />
                </div>
            </div>

            {/* Linked Services */}
            <div className={cardClass}>
                <div className={titleClass}>
                    연계 서비스
                </div>
                <div className="flex flex-1 items-center justify-center gap-8 py-4">
                    <StyledGauge value={2500} total={4000} color="#10b981" label="CDN 접속 개수" />
                    <StyledGauge value={3800} total={4000} color="#f59e0b" label="RTSP 접속 개수" />
                </div>
            </div>

            {/* Network Usage */}
            <div className={cardClass}>
                <div className={titleClass}>
                    망 사용량
                </div>
                <div className="flex flex-1 flex-col items-center justify-center px-12 py-4">
                    {/* Progress Bar Container: Light Grey Background */}
                    <div className="w-full h-12 flex relative rounded overflow-hidden bg-slate-100">
                        {/* Filled Part: Red */}
                        <div style={{ width: '45%', backgroundColor: '#ef4444' }} className="h-full"></div>
                    </div>
                    {/* Black font for usage text */}
                    <div className="mt-4 text-lg font-bold text-slate-900">
                        4.5G / 10G 사용 중
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ResourceCharts;
