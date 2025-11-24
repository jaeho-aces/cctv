import React from 'react';
import { LayoutGrid, Table } from 'lucide-react';
import clsx from 'clsx';

interface ViewToggleProps {
    view: 'grid' | 'table';
    onToggle: (view: 'grid' | 'table') => void;
}

const ViewToggle: React.FC<ViewToggleProps> = ({ view, onToggle }) => {
    return (
        <div className="view-toggle">
            <button
                className={clsx('toggle-btn', { active: view === 'grid' })}
                onClick={() => onToggle('grid')}
            >
                <LayoutGrid size={16} />
                <span>Grid</span>
            </button>
            <button
                className={clsx('toggle-btn', { active: view === 'table' })}
                onClick={() => onToggle('table')}
            >
                <Table size={16} />
                <span>Table</span>
            </button>
        </div>
    );
};

export default ViewToggle;
