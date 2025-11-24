import React from 'react';
import { X } from 'lucide-react';
import '../../styles/cctv.css';
import Button from '../common/Button';

interface DeviceModalProps {
    isOpen: boolean;
    onClose: () => void;
    title: string;
}

const DeviceModal: React.FC<DeviceModalProps> = ({ isOpen, onClose, title }) => {
    if (!isOpen) return null;

    return (
        <div className="modal-overlay">
            <div className="modal-container">
                <div className="modal-header">
                    <h3>{title}</h3>
                    <button className="close-btn" onClick={onClose}>
                        <X size={20} />
                    </button>
                </div>
                <div className="modal-content">
                    <div className="form-notice">** Required fields</div>

                    <div className="form-grid">
                        <div className="form-group">
                            <label className="required">Camera Number</label>
                            <div className="input-wrapper">
                                <input type="text" className="form-input error" defaultValue="1234" />
                                <span className="error-icon">!</span>
                            </div>
                        </div>

                        <div className="form-group">
                            <label className="required">HQ</label>
                            <select className="form-select">
                                <option>Construction Dept</option>
                            </select>
                        </div>

                        <div className="form-group">
                            <label className="required">Branch</label>
                            <select className="form-select">
                                <option>Select Branch</option>
                            </select>
                        </div>

                        <div className="form-group">
                            <label className="required">Route</label>
                            <select className="form-select">
                                <option>Gyeongbu Expressway(1)</option>
                            </select>
                        </div>

                        <div className="form-group">
                            <label>Highway Name</label>
                            <input type="text" className="form-input" />
                        </div>

                        <div className="form-group">
                            <label>Highway ID</label>
                            <input type="text" className="form-input" />
                        </div>

                        <div className="form-group">
                            <label className="required">Milestone</label>
                            <input type="text" className="form-input" defaultValue="120.00" />
                        </div>

                        <div className="form-group">
                            <label className="required">Install Region</label>
                            <input type="text" className="form-input" defaultValue="Yangjae" />
                        </div>

                        <div className="form-group full-width">
                            <label className="required">Encoder URL</label>
                            <input type="text" className="form-input" placeholder="rtsp://..." />
                        </div>

                        <div className="form-group">
                            <label>WMS Port</label>
                            <input type="text" className="form-input" />
                        </div>

                        <div className="form-group">
                            <label>Link Start</label>
                            <input type="text" className="form-input" />
                        </div>

                        <div className="form-group">
                            <label>Link End</label>
                            <input type="text" className="form-input" />
                        </div>

                        <div className="form-group">
                            <label>Direction</label>
                            <input type="text" className="form-input" />
                        </div>

                        <div className="form-group">
                            <label>Longitude</label>
                            <input type="text" className="form-input" />
                        </div>

                        <div className="form-group">
                            <label>Latitude</label>
                            <input type="text" className="form-input" />
                        </div>

                        <div className="form-group checkbox-group">
                            <label>ALIVE</label>
                            <input type="checkbox" defaultChecked />
                        </div>

                        <div className="form-group checkbox-group">
                            <label>BYPASS</label>
                            <input type="checkbox" defaultChecked />
                        </div>

                        <div className="form-group">
                            <label className="required">Convert Server</label>
                            <div className="server-select-group">
                                <select className="form-select">
                                    <option>172.16.13.21</option>
                                </select>
                                <div className="checkbox-inline">
                                    <label><input type="checkbox" defaultChecked /> Live</label>
                                    <label><input type="checkbox" defaultChecked /> JPG</label>
                                </div>
                            </div>
                        </div>

                        <div className="form-group">
                            <label className="required">Add Save</label>
                            <div className="checkbox-inline">
                                <label><input type="checkbox" /> MP4</label>
                                <label><input type="checkbox" /> JPG</label>
                            </div>
                        </div>

                        <div className="form-group">
                            <label className="required">Media Server</label>
                            <select className="form-select">
                                <option>Not Selected</option>
                            </select>
                        </div>

                        <div className="form-group checkbox-group">
                            <label>HLS ALIVE</label>
                            <input type="checkbox" />
                        </div>

                        <div className="form-group">
                            <label>HLS Duration</label>
                            <input type="text" className="form-input" defaultValue="30" />
                        </div>

                        <div className="form-group full-width">
                            <label>HLS URL</label>
                            <input type="text" className="form-input" defaultValue="live1.exmobile.hscdn.com" disabled />
                        </div>

                        <div className="form-group full-width">
                            <label>Public URL</label>
                            <input type="text" className="form-input" defaultValue="konway10.hscdn.com" disabled />
                        </div>

                        <div className="form-group">
                            <label>Stream Usage</label>
                            <input type="text" className="form-input" defaultValue="exlive" disabled />
                        </div>

                    </div>
                </div>
                <div className="modal-footer">
                    <Button variant="primary" onClick={onClose}>Confirm</Button>
                    <Button variant="secondary">Continue</Button>
                    <Button variant="secondary" onClick={onClose}>Cancel</Button>
                </div>
            </div>
        </div>
    );
};

export default DeviceModal;
