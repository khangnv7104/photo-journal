import { useState } from 'react';
import './PhotoGallery.css';

const PhotoGallery = ({ photos, onPhotoClick, onDeletePhoto }) => {
  const [deleteConfirm, setDeleteConfirm] = useState(null);

  const handleDeleteClick = (e, photoId) => {
    e.stopPropagation();
    setDeleteConfirm(photoId);
  };

  const confirmDelete = () => {
    if (deleteConfirm) {
      onDeletePhoto(deleteConfirm);
      setDeleteConfirm(null);
    }
  };

  const cancelDelete = () => {
    setDeleteConfirm(null);
  };

  if (photos.length === 0) {
    return (
      <div className="empty-gallery">
        <div className="empty-icon">📷</div>
        <h3>Chưa có ảnh nào</h3>
        <p>Nhấn nút "+" để chụp ảnh đầu tiên của bạn!</p>
      </div>
    );
  }

  return (
    <>
      <div className="photo-gallery">
        {photos.map((photo) => (
          <div
            key={photo.id}
            className="photo-item"
            onClick={() => onPhotoClick(photo)}
          >
            <img src={photo.webviewPath} alt={photo.title} loading="lazy" />
            <div className="photo-overlay">
              <h4 className="photo-title">{photo.title}</h4>
              <button
                className="delete-btn"
                onClick={(e) => handleDeleteClick(e, photo.id)}
              >
                🗑️
              </button>
            </div>
          </div>
        ))}
      </div>

      {deleteConfirm && (
        <div className="modal-overlay">
          <div className="modal-content">
            <h3>Xác nhận xóa</h3>
            <p>Bạn có chắc chắn muốn xóa ảnh này không?</p>
            <div className="modal-actions">
              <button className="btn-cancel" onClick={cancelDelete}>
                Hủy
              </button>
              <button className="btn-delete" onClick={confirmDelete}>
                Xóa
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default PhotoGallery;