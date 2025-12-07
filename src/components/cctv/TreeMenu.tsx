import React, { useState } from 'react';
import { ChevronRight, ChevronDown, Server, MapPin, Video } from 'lucide-react';
import clsx from 'clsx';
import { type TreeNode as TreeNodeType } from '../../data/mockData';

interface TreeMenuProps {
    items: TreeNodeType[];
}

const TreeNode: React.FC<{ item: TreeNodeType; level: number }> = ({ item, level }) => {
    const [isOpen, setIsOpen] = useState(item.isOpen ?? (level === 0));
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
                    {item.type === 'camera' && <Video size={14} />}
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
