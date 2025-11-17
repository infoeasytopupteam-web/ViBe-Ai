
import React from 'react';
import { ImageIcon } from './icons/ImageIcon';
import { DownloadIcon } from './icons/DownloadIcon';
import { ReplaceIcon } from './icons/ReplaceIcon';

interface ImageDisplayProps {
  originalImage: string | null;
  editedImage: string | null;
  isGenerateMode: boolean;
  onUseAsOriginal: () => void;
}

const ImagePlaceholder = ({ isGenerateMode }: { isGenerateMode: boolean }) => (
    <div className="w-full h-full flex flex-col items-center justify-center bg-gray-700/50 rounded-lg text-gray-400 text-center p-4">
        <ImageIcon className="w-16 h-16 mb-4 opacity-50" />
        <p className="font-semibold">{isGenerateMode ? 'Your generated image will appear here' : 'Your images will appear here'}</p>
        <p className="text-sm">{isGenerateMode ? 'Type a prompt and click Generate' : 'Upload an image and provide an edit prompt'}</p>
    </div>
);

const ResultPanel = ({ title, image, onDownload, onUseAsOriginal }: { title: string, image: string | null, onDownload: () => void, onUseAsOriginal: () => void }) => (
    <div className="flex flex-col items-center">
        <div className="w-full flex justify-between items-center mb-2">
            <h3 className="text-lg font-semibold text-gray-300">{title}</h3>
            {image && (
                 <div className="flex items-center gap-2">
                    <button 
                        onClick={onUseAsOriginal}
                        className="flex items-center gap-2 px-3 py-1 text-sm bg-gray-700 hover:bg-purple-600 rounded-md transition-colors text-gray-200"
                        aria-label="Use this image as the new original"
                    >
                        <ReplaceIcon className="w-4 h-4" />
                        Use as Original
                    </button>
                    <button 
                        onClick={onDownload}
                        className="flex items-center gap-2 px-3 py-1 text-sm bg-gray-700 hover:bg-purple-600 rounded-md transition-colors text-gray-200"
                        aria-label="Download image"
                    >
                        <DownloadIcon className="w-4 h-4" />
                        Download
                    </button>
                 </div>
            )}
        </div>
        <div className="aspect-square w-full bg-gray-700 rounded-lg overflow-hidden flex items-center justify-center">
          {image ? (
            <img src={image} alt={title} className="object-contain w-full h-full" />
          ) : (
            <div className="text-center text-gray-500 p-4">
                <p>Your result will appear here.</p>
            </div>
          )}
        </div>
      </div>
);


export function ImageDisplay({ originalImage, editedImage, isGenerateMode, onUseAsOriginal }: ImageDisplayProps) {
  if (!originalImage && !editedImage) {
    return <ImagePlaceholder isGenerateMode={isGenerateMode} />;
  }
  
  const handleDownload = () => {
    if (!editedImage) return;
    const link = document.createElement('a');
    link.href = editedImage;
    link.download = `vibe-ai-image-${Date.now()}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  if (isGenerateMode) {
      return <ResultPanel title="Generated" image={editedImage} onDownload={handleDownload} onUseAsOriginal={onUseAsOriginal} />
  }

  return (
    <div className="w-full h-full grid grid-cols-1 md:grid-cols-2 gap-4">
      <div className="flex flex-col items-center">
        <h3 className="text-lg font-semibold mb-2 text-gray-300">Original</h3>
        <div className="aspect-square w-full bg-gray-700 rounded-lg overflow-hidden flex items-center justify-center">
          {originalImage ? (
            <img src={originalImage} alt="Original" className="object-contain w-full h-full" />
          ) : (
            <span className="text-gray-500">No image uploaded</span>
          )}
        </div>
      </div>
      <ResultPanel title="Edited" image={editedImage} onDownload={handleDownload} onUseAsOriginal={onUseAsOriginal} />
    </div>
  );
}