import { useState } from 'react';
import './PhotoDetail.css';

const PhotoDetail = ({ photo, onClose, onShare, onUpdateTitle, onDelete }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(photo.title);

  const handleSaveTitle = () => {
    if (editTitle.trim() && editTitle !== photo.title) {
      onUpdateTitle(photo.id, editTitle.trim());
    }
    setIsEditing(false);
  };

  const handleCancelEdit = () => {
    setEditTitle(photo.title);
    setIsEditing(false);
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('vi-VN', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="photo-detail-overlay">
      <div className="photo-detail-content">
        <div className="photo-detail-header">
          <button className="close-btn" onClick={onClose}>
            ✕
          </button>
          <div className="photo-actions">
            <button className="action-btn" onClick={() => onShare(photo)}>
              📤
            </button>
            <button className="action-btn edit-btn" onClick={() => setIsEditing(true)}>
              ✏️
            </button>
            <button className="action-btn delete-btn" onClick={() => onDelete(photo.id)}>
              🗑️
            </button>
          </div>
        </div>

        <div className="photo-detail-image">
          <img src={photo.webviewPath} alt={photo.title} />
        </div>

        <div className="photo-detail-info">
          {isEditing ? (
            <div className="edit-title-section">
              <input
                type="text"
                value={editTitle}
                onChange={(e) => setEditTitle(e.target.value)}
                className="edit-title-input"
                placeholder="Nhập tiêu đề..."
                autoFocus
              />
              <div className="edit-actions">
                <button className="btn-cancel" onClick={handleCancelEdit}>
                  Hủy
                </button>
                <button className="btn-save" onClick={handleSaveTitle}>
                  Lưu
                </button>
              </div>
            </div>
          ) : (
            <h2 className="photo-title" onClick={() => setIsEditing(true)}>
              {photo.title}
              <span className="edit-hint">Nhấn để chỉnh sửa</span>
            </h2>
          )}
          
          <p className="photo-date">
            📅 {formatDate(photo.createdAt)}
          </p>
        </div>
      </div>
    </div>
  );
};

export default PhotoDetail;