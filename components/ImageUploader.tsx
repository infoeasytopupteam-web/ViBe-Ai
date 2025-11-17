
import React, { useCallback, useRef } from 'react';
import { convertFileToBase64 } from '../utils/fileUtils';
import type { UploadedImage } from '../types';
import { ImageIcon } from './icons/ImageIcon';

interface ImageUploaderProps {
  onImageUpload: (image: UploadedImage) => void;
  imagePreviewUrl: string | null;
}

export function ImageUploader({ onImageUpload, imagePreviewUrl }: ImageUploaderProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = useCallback(async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      try {
        const base64 = await convertFileToBase64(file);
        onImageUpload({ file, base64 });
      } catch (error) {
        console.error("Error converting file to base64:", error);
      }
    }
  }, [onImageUpload]);

  const handleUploaderClick = () => {
    fileInputRef.current?.click();
  };
  
  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
  }

  const handleDrop = useCallback(async (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    const file = e.dataTransfer.files?.[0];
    if (file) {
      try {
        const base64 = await convertFileToBase64(file);
        onImageUpload({ file, base64 });
      } catch (error) {
        console.error("Error converting file to base64:", error);
      }
    }
  }, [onImageUpload])

  return (
    <div>
      <label className="block text-sm font-medium text-gray-300 mb-2">1. Upload Image</label>
      <div
        className="group relative flex justify-center items-center w-full h-64 bg-gray-700 border-2 border-dashed border-gray-500 rounded-lg cursor-pointer hover:border-purple-400 transition-colors duration-300"
        onClick={handleUploaderClick}
        onDragOver={handleDragOver}
        onDrop={handleDrop}
      >
        <input
          type="file"
          ref={fileInputRef}
          onChange={handleFileChange}
          className="hidden"
          accept="image/png, image/jpeg, image/webp"
        />
        {imagePreviewUrl ? (
          <>
            <img src={imagePreviewUrl} alt="Preview" className="object-contain w-full h-full rounded-lg" />
            <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <span className="text-white font-semibold">Change Image</span>
            </div>
          </>
        ) : (
          <div className="text-center text-gray-400">
            <ImageIcon className="mx-auto h-12 w-12" />
            <p className="mt-2">
              <span className="font-semibold text-purple-400">Click to upload</span> or drag and drop
            </p>
            <p className="text-xs">PNG, JPG, WEBP</p>
          </div>
        )}
      </div>
    </div>
  );
}
