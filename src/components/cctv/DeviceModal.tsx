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
                    <div className="form-notice">** 필수 입력 항목</div>

                    <div className="form-grid">
                        <div className="form-group">
                            <label className="required">카메라 번호</label>
                            <div className="input-wrapper">
                                <input type="text" className="form-input error" defaultValue="1234" />
                            </div>
                        </div>

                        <div className="form-group">
                            <label className="required">본부</label>
                            <select className="form-select">
                                <option>건설본부</option>
                            </select>
                        </div>

                        <div className="form-group">
                            <label className="required">지사</label>
                            <select className="form-select">
                                <option>지사 선택</option>
                            </select>
                        </div>

                        <div className="form-group">
                            <label className="required">노선</label>
                            <select className="form-select">
                                <option>경부선(1)</option>
                            </select>
                        </div>

                        <div className="form-group">
                            <label>고속도로명</label>
                            <input type="text" className="form-input" />
                        </div>

                        <div className="form-group">
                            <label>고속도로 ID</label>
                            <input type="text" className="form-input" />
                        </div>

                        <div className="form-group">
                            <label className="required">이정</label>
                            <input type="text" className="form-input" defaultValue="120.00" />
                        </div>

                        <div className="form-group">
                            <label className="required">설치 지역</label>
                            <input type="text" className="form-input" defaultValue="양재" />
                        </div>

                        <div className="form-group full-width">
                            <label className="required">인코더 URL</label>
                            <input type="text" className="form-input" placeholder="rtsp://..." />
                        </div>

                        <div className="form-group">
                            <label>WMS 포트</label>
                            <input type="text" className="form-input" />
                        </div>

                        <div className="form-group">
                            <label>링크 시작</label>
                            <input type="text" className="form-input" />
                        </div>

                        <div className="form-group">
                            <label>링크 종료</label>
                            <input type="text" className="form-input" />
                        </div>

                        <div className="form-group">
                            <label>방향</label>
                            <input type="text" className="form-input" />
                        </div>

                        <div className="form-group">
                            <label>경도</label>
                            <input type="text" className="form-input" />
                        </div>

                        <div className="form-group">
                            <label>위도</label>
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
                            <label className="required">변환 서버</label>
                            <div className="server-select-group">
                                <select className="form-select">
                                    <option>172.16.13.21</option>
                                </select>
                                <div className="checkbox-inline">
                                    <label><input type="checkbox" defaultChecked /> 라이브</label>
                                    <label><input type="checkbox" defaultChecked /> JPG</label>
                                </div>
                            </div>
                        </div>

                        <div className="form-group">
                            <label className="required">저장 추가</label>
                            <div className="checkbox-inline">
                                <label><input type="checkbox" /> MP4</label>
                                <label><input type="checkbox" /> JPG</label>
                            </div>
                        </div>

                        <div className="form-group">
                            <label className="required">미디어 서버</label>
                            <select className="form-select">
                                <option>선택 안함</option>
                            </select>
                        </div>

                        <div className="form-group checkbox-group">
                            <label>HLS ALIVE</label>
                            <input type="checkbox" />
                        </div>

                        <div className="form-group">
                            <label>HLS 지속시간</label>
                            <input type="text" className="form-input" defaultValue="30" />
                        </div>

                        <div className="form-group full-width">
                            <label>HLS URL</label>
                            <input type="text" className="form-input" defaultValue="live1.exmobile.hscdn.com" disabled />
                        </div>

                        <div className="form-group full-width">
                            <label>공개 URL</label>
                            <input type="text" className="form-input" defaultValue="konway10.hscdn.com" disabled />
                        </div>

                        <div className="form-group">
                            <label>스트림 용도</label>
                            <input type="text" className="form-input" defaultValue="exlive" disabled />
                        </div>

                    </div>
                </div>
                <div className="modal-footer">
                    <Button variant="primary" onClick={onClose}>저장</Button>
                    <Button variant="secondary" onClick={onClose}>취소</Button>
                </div>
            </div>
        </div>
    );
};

export default DeviceModal;
