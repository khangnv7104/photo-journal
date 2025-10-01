import { useState, useEffect } from 'react';
import { Camera, CameraResultType, CameraSource } from '@capacitor/camera';
import { Filesystem, Directory } from '@capacitor/filesystem';
import { Preferences } from '@capacitor/preferences';
import { Share } from '@capacitor/share';
import { Capacitor } from '@capacitor/core';

const PHOTOS_KEY = 'photos';

export const usePhotos = () => {
  const [photos, setPhotos] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadPhotos();
  }, []);

  const loadPhotos = async () => {
    try {
      const { value } = await Preferences.get({ key: PHOTOS_KEY });
      const savedPhotos = value ? JSON.parse(value) : [];
      
      // Kiểm tra platform và load photos phù hợp
      if (Capacitor.isNativePlatform()) {
        // Load ảnh từ filesystem cho native platforms
        for (let photo of savedPhotos) {
          const file = await Filesystem.readFile({
            path: photo.filepath,
            directory: Directory.Data
          });
          photo.webviewPath = `data:image/jpeg;base64,${file.data}`;
        }
      }
      
      setPhotos(savedPhotos);
    } catch (error) {
      console.error('Error loading photos:', error);
    }
  };

  const takePhoto = async (title = '') => {
    if (!title.trim()) {
      alert('Vui lòng nhập tiêu đề cho ảnh!');
      return;
    }

    setLoading(true);
    try {
      const photo = await Camera.getPhoto({
        resultType: CameraResultType.Uri,
        source: CameraSource.Camera,
        quality: 90,
        allowEditing: false
      });

      const savedPhoto = await savePhoto(photo, title);
      setPhotos(prev => [savedPhoto, ...prev]);
    } catch (error) {
      console.error('Error taking photo:', error);
      alert('Lỗi khi chụp ảnh: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  const savePhoto = async (photo, title) => {
    const fileName = `photo_${Date.now()}.jpeg`;
    const savedFile = await Filesystem.writeFile({
      path: fileName,
      data: photo.base64String || await fetch(photo.webPath).then(r => r.blob()).then(b => convertBlobToBase64(b)),
      directory: Directory.Data
    });

    const newPhoto = {
      id: Date.now().toString(),
      filepath: fileName,
      webviewPath: photo.webPath,
      title: title,
      createdAt: new Date().toISOString()
    };

    // Lưu vào Preferences
    const currentPhotos = [...photos, newPhoto];
    await Preferences.set({
      key: PHOTOS_KEY,
      value: JSON.stringify(currentPhotos)
    });

    return newPhoto;
  };

  const deletePhoto = async (photoId) => {
    try {
      const photoToDelete = photos.find(p => p.id === photoId);
      if (photoToDelete) {
        // Xóa file
        await Filesystem.deleteFile({
          path: photoToDelete.filepath,
          directory: Directory.Data
        });
      }

      const updatedPhotos = photos.filter(p => p.id !== photoId);
      setPhotos(updatedPhotos);

      // Cập nhật Preferences
      await Preferences.set({
        key: PHOTOS_KEY,
        value: JSON.stringify(updatedPhotos)
      });
    } catch (error) {
      console.error('Error deleting photo:', error);
    }
  };

  const updatePhotoTitle = async (photoId, newTitle) => {
    try {
      const updatedPhotos = photos.map(photo => 
        photo.id === photoId ? { ...photo, title: newTitle } : photo
      );
      
      setPhotos(updatedPhotos);
      
      // Cập nhật Preferences
      await Preferences.set({
        key: PHOTOS_KEY,
        value: JSON.stringify(updatedPhotos)
      });
    } catch (error) {
      console.error('Error updating photo title:', error);
    }
  };

  const sharePhoto = async (photo) => {
    try {
      await Share.share({
        title: photo.title,
        text: `Chia sẻ ảnh: ${photo.title}`,
        url: photo.webviewPath,
        dialogTitle: 'Chia sẻ ảnh'
      });
    } catch (error) {
      console.error('Error sharing photo:', error);
    }
  };

  return {
    photos,
    loading,
    takePhoto,
    deletePhoto,
    updatePhotoTitle,
    sharePhoto,
    loadPhotos
  };
};

// Helper function
const convertBlobToBase64 = (blob) => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = reject;
    reader.onload = () => {
      resolve(reader.result.split(',')[1]);
    };
    reader.readAsDataURL(blob);
  });
};