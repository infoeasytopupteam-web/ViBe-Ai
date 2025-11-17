
import React from 'react';
import { ScissorsIcon } from './icons/ScissorsIcon';
import { WandSparklesIcon } from './icons/WandSparklesIcon';
import { CameraIcon } from './icons/CameraIcon';
import { SmileIcon } from './icons/SmileIcon';

interface MagicEditsProps {
  onEdit: (prompt: string) => void;
  isLoading: boolean;
  disabled: boolean;
}

const magicActions = [
  { 
    label: "Remove BG", 
    prompt: "Remove the background, leaving only the main subject. The new background should be transparent.",
    icon: ScissorsIcon 
  },
  { 
    label: "Enhance", 
    prompt: "Enhance the image quality, making it sharper, brighter, and more vibrant.", 
    icon: WandSparklesIcon 
  },
  { 
    label: "Vintage", 
    prompt: "Apply a vintage filter to the image, giving it a retro, old-fashioned look.", 
    icon: CameraIcon 
  },
  { 
    label: "Cartoonify", 
    prompt: "Turn the image into a cartoon or an illustration.", 
    icon: SmileIcon 
  },
];

export function MagicEdits({ onEdit, isLoading, disabled }: MagicEditsProps) {
  return (
    <div className="flex-shrink-0">
      <label className="block text-sm font-medium text-gray-300 mb-2">3. Or Try a Magic Edit</label>
      <div className="grid grid-cols-2 gap-3">
        {magicActions.map(({ label, prompt, icon: Icon }) => (
          <button
            key={label}
            onClick={() => onEdit(prompt)}
            disabled={isLoading || disabled}
            className="flex items-center justify-center gap-2 p-3 bg-gray-700 hover:bg-purple-600 rounded-lg transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed disabled:bg-gray-700 text-sm font-medium"
          >
            <Icon className="w-4 h-4" />
            <span>{label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
