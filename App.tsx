
import React, { useState, useCallback } from 'react';
import { Header } from './components/Header';
import { ImageUploader } from './components/ImageUploader';
import { PromptInput } from './components/PromptInput';
import { ImageDisplay } from './components/ImageDisplay';
import { Loader } from './components/Loader';
import { AlertTriangle } from './components/icons/AlertTriangleIcon';
import { TrashIcon } from './components/icons/TrashIcon';
import { MagicEdits } from './components/MagicEdits';
import { generateImageFromPrompt, editImageWithPrompt } from './services/geminiService';
import { dataURLtoFile } from './utils/fileUtils';
import type { UploadedImage } from './types';

export default function App() {
  const [originalImage, setOriginalImage] = useState<UploadedImage | null>(null);
  const [editedImage, setEditedImage] = useState<string | null>(null);
  const [prompt, setPrompt] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const isGenerateMode = originalImage === null;

  const handleImageUpload = (image: UploadedImage) => {
    setOriginalImage(image);
    setEditedImage(null);
    setError(null);
  };
  
  const handleUseAsOriginal = useCallback(() => {
    if (!editedImage) return;

    try {
        const file = dataURLtoFile(editedImage, `generated-image-${Date.now()}.png`);
        handleImageUpload({ file, base64: editedImage });
    } catch (err) {
        console.error("Error using image as original:", err);
        setError(err instanceof Error ? err.message : "Could not use the generated image. Please try downloading and re-uploading it.");
    }
  }, [editedImage]);

  const handleGenerate = useCallback(async (promptOverride?: string) => {
    const currentPrompt = promptOverride || prompt;
    if (!currentPrompt.trim()) {
      setError(isGenerateMode ? 'Please provide a prompt to generate an image.' : 'Please provide an editing prompt.');
      return;
    }

    setIsLoading(true);
    setError(null);
    setEditedImage(null);

    try {
      let generatedImageBase64: string | null;

      if (isGenerateMode) {
        generatedImageBase64 = await generateImageFromPrompt(currentPrompt);
      } else {
        const { base64, file } = originalImage!; // Non-null assertion because !isGenerateMode
        const base64Data = base64.split(',')[1];
        const mimeType = file.type;
        generatedImageBase64 = await editImageWithPrompt(base64Data, mimeType, currentPrompt);
      }
      
      if (generatedImageBase64) {
        const mimeType = isGenerateMode ? 'image/png' : originalImage!.file.type;
        setEditedImage(`data:${mimeType};base64,${generatedImageBase64}`);
      } else {
        throw new Error('The API did not return an image.');
      }
    } catch (err) {
      console.error(err);
      setError(err instanceof Error ? err.message : 'An unexpected error occurred. Please try again.');
    } finally {
      setIsLoading(false);
    }
  }, [originalImage, prompt, isGenerateMode]);
  
  const handleClear = () => {
    setOriginalImage(null);
    setEditedImage(null);
    setPrompt('');
    setError(null);
    setIsLoading(false);
  }

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 flex flex-col font-sans">
      <Header />
      <main className="flex-grow container mx-auto p-4 lg:p-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 h-full">
          {/* Controls Column */}
          <div className="lg:col-span-4 bg-gray-800 rounded-2xl shadow-lg p-6 flex flex-col space-y-6 h-full">
            <div className="flex justify-between items-center">
                <h2 className="text-xl font-semibold text-gray-200">Controls</h2>
                {(originalImage || editedImage) && (
                    <button 
                        onClick={handleClear}
                        className="flex items-center gap-2 text-sm text-gray-400 hover:text-red-400 transition-colors"
                        aria-label="Clear all"
                    >
                        <TrashIcon className="w-4 h-4" />
                        Clear All
                    </button>
                )}
            </div>
            <ImageUploader onImageUpload={handleImageUpload} imagePreviewUrl={originalImage?.base64 ?? null} />
            <PromptInput
              prompt={prompt}
              setPrompt={setPrompt}
              onSubmit={() => handleGenerate()}
              isLoading={isLoading}
              isGenerateMode={isGenerateMode}
            />
            {!isGenerateMode && (
                <MagicEdits 
                    onEdit={handleGenerate}
                    isLoading={isLoading}
                    disabled={!originalImage}
                />
            )}
          </div>

          {/* Display Column */}
          <div className="lg:col-span-8 bg-gray-800 rounded-2xl shadow-lg p-6 flex flex-col items-center justify-center min-h-[400px] lg:min-h-0">
            {isLoading ? (
              <Loader />
            ) : error ? (
              <div className="text-center text-red-400 flex flex-col items-center">
                <AlertTriangle className="w-12 h-12 mb-4" />
                <h3 className="text-lg font-semibold">Operation Failed</h3>
                <p className="text-sm text-red-300 max-w-md">{error}</p>
              </div>
            ) : (
              <ImageDisplay
                originalImage={originalImage?.base64 ?? null}
                editedImage={editedImage}
                isGenerateMode={isGenerateMode}
                onUseAsOriginal={handleUseAsOriginal}
              />
            )}
          </div>
        </div>
      </main>
      <footer className="text-center p-4 text-gray-500 text-sm">
        <p>Powered by Gemini 2.5 Flash Image. Created by Kawsar Mahmud.</p>
      </footer>
    </div>
  );
}