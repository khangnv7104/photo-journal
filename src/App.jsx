import { useState } from 'react';
import { usePhotos } from './hooks/usePhotos';
import Header from './components/Header';
import PhotoGallery from './components/PhotoGallery';
import PhotoDetail from './components/PhotoDetail';
import CameraCapture from './components/CameraCapture';
import './App.css';

function App() {
  const [selectedPhoto, setSelectedPhoto] = useState(null);
  const { 
    photos, 
    loading, 
    takePhoto, 
    deletePhoto, 
    updatePhotoTitle, 
    sharePhoto 
  } = usePhotos();

  const handlePhotoClick = (photo) => {
    setSelectedPhoto(photo);
  };

  const handleCloseDetail = () => {
    setSelectedPhoto(null);
  };

  const handleDeletePhoto = async (photoId) => {
    await deletePhoto(photoId);
    setSelectedPhoto(null);
  };

  return (
    <div className="app">
      <Header 
        title="📷 Photo Journal" 
        rightAction={
          <div className="header-stats">
            {photos.length} ảnh
          </div>
        }
      />
      
      <main className="main-content">
        <PhotoGallery 
          photos={photos}
          onPhotoClick={handlePhotoClick}
          onDeletePhoto={deletePhoto}
        />
      </main>

      <CameraCapture 
        onCapture={takePhoto}
        loading={loading}
      />

      {selectedPhoto && (
        <PhotoDetail
          photo={selectedPhoto}
          onClose={handleCloseDetail}
          onShare={sharePhoto}
          onUpdateTitle={updatePhotoTitle}
          onDelete={handleDeletePhoto}
        />
      )}
    </div>
  );
}

export default App;
