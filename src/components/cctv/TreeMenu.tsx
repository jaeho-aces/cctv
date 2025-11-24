import React, { useState } from 'react';
import { ChevronRight, ChevronDown, Server, MapPin } from 'lucide-react';
import clsx from 'clsx';

export interface TreeItem {
    id: string;
    label: string;
    type: 'server' | 'region' | 'sub-region';
    children?: TreeItem[];
}

interface TreeMenuProps {
    items: TreeItem[];
}

const TreeNode: React.FC<{ item: TreeItem; level: number }> = ({ item, level }) => {
    const [isOpen, setIsOpen] = useState(level === 0); // Open first level by default
    const hasChildren = item.children && item.children.length > 0;

    return (
        <div className="tree-node">
            <div
                className={clsx('tree-item', { 'has-children': hasChildren })}
                style={{ paddingLeft: `${level * 16 + 8}px` }}
                onClick={() => hasChildren && setIsOpen(!isOpen)}
            >
                {hasChildren && (
                    <span className="tree-toggle">
                        {isOpen ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
                    </span>
                )}
                {!hasChildren && <span style={{ width: 14 }} />}

                <span className="tree-icon">
                    {item.type === 'server' && <Server size={14} />}
                    {item.type === 'region' && <MapPin size={14} />}
                    {item.type === 'sub-region' && <MapPin size={14} />}
                </span>
                <span className="tree-label">{item.label}</span>
            </div>

            {isOpen && hasChildren && (
                <div className="tree-children">
                    {item.children!.map((child) => (
                        <TreeNode key={child.id} item={child} level={level + 1} />
                    ))}
                </div>
            )}
        </div>
    );
};

const TreeMenu: React.FC<TreeMenuProps> = ({ items }) => {
    return (
        <div className="tree-menu">
            {items.map((item) => (
                <TreeNode key={item.id} item={item} level={0} />
            ))}
        </div>
    );
};

export default TreeMenu;
