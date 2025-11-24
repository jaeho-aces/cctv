import { X } from 'lucide-react';
import '../../../styles/design2.css';

interface DeviceModalProps {
    isOpen: boolean;
    onClose: () => void;
    title: string;
}

const DeviceModal = ({ isOpen, onClose, title }: DeviceModalProps) => {
    if (!isOpen) return null;

    return (
        <div style={{
            position: 'fixed',
            top: 0,
            left: 0,
            width: '100vw',
            height: '100vh',
            backgroundColor: 'rgba(0, 0, 0, 0.7)',
            backdropFilter: 'blur(4px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 50
        }}>
            <div className="d2-card" style={{ width: '800px', maxHeight: '90vh', display: 'flex', flexDirection: 'column', padding: 0, overflow: 'hidden' }}>
                {/* Header */}
                <div className="d2-header" style={{ height: '3.5rem', padding: '0 1.5rem', borderBottom: '1px solid #334155', flexShrink: 0 }}>
                    <h3 className="text-lg font-semibold text-white">{title}</h3>
                    <button onClick={onClose} className="text-slate-400 hover:text-white">
                        <X size={20} />
                    </button>
                </div>

                {/* Content */}
                <div className="p-6 overflow-y-auto custom-scrollbar" style={{ padding: '1.5rem', flex: 1 }}>
                    <div className="text-xs text-rose-400 mb-4 font-medium">** Required fields</div>

                    <div className="grid grid-cols-2 gap-x-6 gap-y-4" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem 1.5rem' }}>

                        {/* Camera Number */}
                        <div className="space-y-1">
                            <label className="text-xs text-indigo-400 font-medium">Camera Number *</label>
                            <input type="text" className="w-full bg-slate-900 border border-slate-700 rounded px-3 py-2 text-white focus:border-indigo-500 outline-none text-sm" defaultValue="1234" />
                        </div>

                        {/* HQ */}
                        <div className="space-y-1">
                            <label className="text-xs text-indigo-400 font-medium">HQ *</label>
                            <select className="w-full bg-slate-900 border border-slate-700 rounded px-3 py-2 text-white focus:border-indigo-500 outline-none text-sm">
                                <option>Construction Dept</option>
                            </select>
                        </div>

                        {/* Branch */}
                        <div className="space-y-1">
                            <label className="text-xs text-indigo-400 font-medium">Branch *</label>
                            <select className="w-full bg-slate-900 border border-slate-700 rounded px-3 py-2 text-white focus:border-indigo-500 outline-none text-sm">
                                <option>Select Branch</option>
                            </select>
                        </div>

                        {/* Route */}
                        <div className="space-y-1">
                            <label className="text-xs text-indigo-400 font-medium">Route *</label>
                            <select className="w-full bg-slate-900 border border-slate-700 rounded px-3 py-2 text-white focus:border-indigo-500 outline-none text-sm">
                                <option>Gyeongbu Expressway(1)</option>
                            </select>
                        </div>

                        {/* Highway Name */}
                        <div className="space-y-1">
                            <label className="text-xs text-slate-400 font-medium">Highway Name</label>
                            <input type="text" className="w-full bg-slate-900 border border-slate-700 rounded px-3 py-2 text-white focus:border-indigo-500 outline-none text-sm" />
                        </div>

                        {/* Highway ID */}
                        <div className="space-y-1">
                            <label className="text-xs text-slate-400 font-medium">Highway ID</label>
                            <input type="text" className="w-full bg-slate-900 border border-slate-700 rounded px-3 py-2 text-white focus:border-indigo-500 outline-none text-sm" />
                        </div>

                        {/* Milestone */}
                        <div className="space-y-1">
                            <label className="text-xs text-indigo-400 font-medium">Milestone *</label>
                            <input type="text" className="w-full bg-slate-900 border border-slate-700 rounded px-3 py-2 text-white focus:border-indigo-500 outline-none text-sm" defaultValue="120.00" />
                        </div>

                        {/* Install Region */}
                        <div className="space-y-1">
                            <label className="text-xs text-indigo-400 font-medium">Install Region *</label>
                            <input type="text" className="w-full bg-slate-900 border border-slate-700 rounded px-3 py-2 text-white focus:border-indigo-500 outline-none text-sm" defaultValue="Yangjae" />
                        </div>

                        {/* Encoder URL (Full Width) */}
                        <div className="space-y-1 col-span-2" style={{ gridColumn: 'span 2' }}>
                            <label className="text-xs text-indigo-400 font-medium">Encoder URL *</label>
                            <input type="text" className="w-full bg-slate-900 border border-slate-700 rounded px-3 py-2 text-white focus:border-indigo-500 outline-none text-sm" placeholder="rtsp://..." />
                        </div>

                        {/* WMS Port */}
                        <div className="space-y-1">
                            <label className="text-xs text-slate-400 font-medium">WMS Port</label>
                            <input type="text" className="w-full bg-slate-900 border border-slate-700 rounded px-3 py-2 text-white focus:border-indigo-500 outline-none text-sm" />
                        </div>

                        {/* Link Start */}
                        <div className="space-y-1">
                            <label className="text-xs text-slate-400 font-medium">Link Start</label>
                            <input type="text" className="w-full bg-slate-900 border border-slate-700 rounded px-3 py-2 text-white focus:border-indigo-500 outline-none text-sm" />
                        </div>

                        {/* Link End */}
                        <div className="space-y-1">
                            <label className="text-xs text-slate-400 font-medium">Link End</label>
                            <input type="text" className="w-full bg-slate-900 border border-slate-700 rounded px-3 py-2 text-white focus:border-indigo-500 outline-none text-sm" />
                        </div>

                        {/* Direction */}
                        <div className="space-y-1">
                            <label className="text-xs text-slate-400 font-medium">Direction</label>
                            <input type="text" className="w-full bg-slate-900 border border-slate-700 rounded px-3 py-2 text-white focus:border-indigo-500 outline-none text-sm" />
                        </div>

                        {/* Longitude */}
                        <div className="space-y-1">
                            <label className="text-xs text-slate-400 font-medium">Longitude</label>
                            <input type="text" className="w-full bg-slate-900 border border-slate-700 rounded px-3 py-2 text-white focus:border-indigo-500 outline-none text-sm" />
                        </div>

                        {/* Latitude */}
                        <div className="space-y-1">
                            <label className="text-xs text-slate-400 font-medium">Latitude</label>
                            <input type="text" className="w-full bg-slate-900 border border-slate-700 rounded px-3 py-2 text-white focus:border-indigo-500 outline-none text-sm" />
                        </div>

                        {/* Checkboxes */}
                        <div className="flex items-center gap-2 pt-4" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', paddingTop: '1rem' }}>
                            <input type="checkbox" defaultChecked className="accent-indigo-500" />
                            <label className="text-sm text-slate-300">ALIVE</label>
                        </div>

                        <div className="flex items-center gap-2 pt-4" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', paddingTop: '1rem' }}>
                            <input type="checkbox" defaultChecked className="accent-indigo-500" />
                            <label className="text-sm text-slate-300">BYPASS</label>
                        </div>

                        {/* Convert Server */}
                        <div className="space-y-1 col-span-2" style={{ gridColumn: 'span 2' }}>
                            <label className="text-xs text-indigo-400 font-medium">Convert Server *</label>
                            <div className="flex gap-4 items-center" style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                                <select className="flex-1 bg-slate-900 border border-slate-700 rounded px-3 py-2 text-white focus:border-indigo-500 outline-none text-sm">
                                    <option>172.16.13.21</option>
                                </select>
                                <div className="flex gap-4" style={{ display: 'flex', gap: '1rem' }}>
                                    <label className="flex items-center gap-2 text-sm text-slate-300">
                                        <input type="checkbox" defaultChecked className="accent-indigo-500" /> Live
                                    </label>
                                    <label className="flex items-center gap-2 text-sm text-slate-300">
                                        <input type="checkbox" defaultChecked className="accent-indigo-500" /> JPG
                                    </label>
                                </div>
                            </div>
                        </div>

                        {/* Add Save */}
                        <div className="space-y-1 col-span-2" style={{ gridColumn: 'span 2' }}>
                            <label className="text-xs text-indigo-400 font-medium">Add Save *</label>
                            <div className="flex gap-4" style={{ display: 'flex', gap: '1rem' }}>
                                <label className="flex items-center gap-2 text-sm text-slate-300">
                                    <input type="checkbox" className="accent-indigo-500" /> MP4
                                </label>
                                <label className="flex items-center gap-2 text-sm text-slate-300">
                                    <input type="checkbox" className="accent-indigo-500" /> JPG
                                </label>
                            </div>
                        </div>

                        {/* Media Server */}
                        <div className="space-y-1 col-span-2" style={{ gridColumn: 'span 2' }}>
                            <label className="text-xs text-indigo-400 font-medium">Media Server *</label>
                            <select className="w-full bg-slate-900 border border-slate-700 rounded px-3 py-2 text-white focus:border-indigo-500 outline-none text-sm">
                                <option>Not Selected</option>
                            </select>
                        </div>

                        {/* HLS ALIVE */}
                        <div className="flex items-center gap-2 pt-4" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', paddingTop: '1rem' }}>
                            <input type="checkbox" className="accent-indigo-500" />
                            <label className="text-sm text-slate-300">HLS ALIVE</label>
                        </div>

                        {/* HLS Duration */}
                        <div className="space-y-1">
                            <label className="text-xs text-slate-400 font-medium">HLS Duration</label>
                            <input type="text" className="w-full bg-slate-900 border border-slate-700 rounded px-3 py-2 text-white focus:border-indigo-500 outline-none text-sm" defaultValue="30" />
                        </div>

                        {/* HLS URL (Full Width) */}
                        <div className="space-y-1 col-span-2" style={{ gridColumn: 'span 2' }}>
                            <label className="text-xs text-slate-400 font-medium">HLS URL</label>
                            <input type="text" className="w-full bg-slate-800 border border-slate-700 rounded px-3 py-2 text-slate-400 outline-none text-sm cursor-not-allowed" defaultValue="live1.exmobile.hscdn.com" disabled />
                        </div>

                        {/* Public URL (Full Width) */}
                        <div className="space-y-1 col-span-2" style={{ gridColumn: 'span 2' }}>
                            <label className="text-xs text-slate-400 font-medium">Public URL</label>
                            <input type="text" className="w-full bg-slate-800 border border-slate-700 rounded px-3 py-2 text-slate-400 outline-none text-sm cursor-not-allowed" defaultValue="konway10.hscdn.com" disabled />
                        </div>

                        {/* Stream Usage */}
                        <div className="space-y-1 col-span-2" style={{ gridColumn: 'span 2' }}>
                            <label className="text-xs text-slate-400 font-medium">Stream Usage</label>
                            <input type="text" className="w-full bg-slate-800 border border-slate-700 rounded px-3 py-2 text-slate-400 outline-none text-sm cursor-not-allowed" defaultValue="exlive" disabled />
                        </div>

                    </div>
                </div>

                {/* Footer */}
                <div className="p-4 border-t border-slate-700 flex justify-end gap-3 bg-slate-800" style={{ padding: '1rem', display: 'flex', justifyContent: 'flex-end', gap: '0.75rem', backgroundColor: '#1e293b', flexShrink: 0 }}>
                    <button onClick={onClose} className="px-4 py-2 rounded bg-indigo-600 text-white hover:bg-indigo-500 transition shadow-lg shadow-indigo-500/20 font-medium">Confirm</button>
                    <button className="px-4 py-2 rounded bg-slate-700 text-slate-200 hover:bg-slate-600 transition font-medium">Continue</button>
                    <button onClick={onClose} className="px-4 py-2 rounded bg-slate-700 text-slate-200 hover:bg-slate-600 transition font-medium">Cancel</button>
                </div>
            </div>
        </div>
    );
};

export default DeviceModal;
