import { useState } from 'react';
import './CameraCapture.css';

const CameraCapture = ({ onCapture, loading }) => {
  const [title, setTitle] = useState('');
  const [isOpen, setIsOpen] = useState(false);

  const handleCapture = async () => {
    if (!title.trim()) {
      alert('Vui lòng nhập tiêu đề cho ảnh!');
      return;
    }

    await onCapture(title);
    setTitle('');
    setIsOpen(false);
  };

  const openModal = () => {
    setIsOpen(true);
  };

  const closeModal = () => {
    setIsOpen(false);
    setTitle('');
  };

  return (
    <>
      <button className="camera-fab" onClick={openModal} disabled={loading}>
        {loading ? '⏳' : '📷'}
      </button>

      {isOpen && (
        <div className="modal-overlay">
          <div className="camera-modal">
            <h3>Chụp ảnh mới</h3>
            <div className="input-group">
              <label htmlFor="photo-title">Tiêu đề ảnh:</label>
              <input
                id="photo-title"
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Nhập tiêu đề cho ảnh..."
                autoFocus
              />
            </div>
            <div className="modal-actions">
              <button className="btn-cancel" onClick={closeModal}>
                Hủy
              </button>
              <button 
                className="btn-capture" 
                onClick={handleCapture}
                disabled={!title.trim() || loading}
              >
                {loading ? 'Đang chụp...' : 'Chụp ảnh'}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default CameraCapture;