import React from 'react';
import { ChevronDown } from 'lucide-react';

interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
    options: { value: string; label: string }[];
    className?: string;
}

const Select: React.FC<SelectProps> = ({ options, className = '', ...props }) => {
    return (
        <div className="relative inline-block w-full">
            <select
                className={`w-full appearance-none bg-slate-900 border border-slate-700 text-slate-200 text-sm rounded px-3 py-2 pr-8 outline-none focus:border-indigo-500 cursor-pointer ${className}`}
                {...props}
            >
                {options.map((option) => (
                    <option key={option.value} value={option.value}>
                        {option.label}
                    </option>
                ))}
            </select>
            <div className="absolute inset-y-0 right-0 flex items-center px-2 pointer-events-none text-slate-400">
                <ChevronDown size={14} />
            </div>
        </div>
    );
};

export default Select;
