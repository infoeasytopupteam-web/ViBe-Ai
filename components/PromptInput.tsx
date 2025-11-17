
import React from 'react';
import { WandSparklesIcon } from './icons/WandSparklesIcon';

interface PromptInputProps {
  prompt: string;
  setPrompt: (prompt: string) => void;
  onSubmit: () => void;
  isLoading: boolean;
  isGenerateMode: boolean;
}

export function PromptInput({ prompt, setPrompt, onSubmit, isLoading, isGenerateMode }: PromptInputProps) {
  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) {
        onSubmit();
    }
  }

  return (
    <div className="flex flex-col flex-grow">
      <label htmlFor="prompt-input" className="block text-sm font-medium text-gray-300 mb-2">
        {isGenerateMode ? '2. Describe Your Image' : '2. Describe Your Edit'}
      </label>
      <textarea
        id="prompt-input"
        value={prompt}
        onChange={(e) => setPrompt(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder={isGenerateMode ? 'e.g., "A photo of a cat programming on a laptop"' : 'e.g., "Add a retro filter"'}
        className="flex-grow w-full p-3 bg-gray-700 border border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition disabled:opacity-50"
        rows={4}
        disabled={isLoading}
      />
      <p className="text-xs text-gray-500 mt-1 text-right">Pro-tip: Press Ctrl+Enter to submit</p>
      <button
        onClick={onSubmit}
        disabled={isLoading || !prompt.trim()}
        className="mt-4 w-full inline-flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-md shadow-sm text-white bg-purple-600 hover:bg-purple-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-800 focus:ring-purple-500 disabled:bg-gray-500 disabled:cursor-not-allowed transition-colors"
      >
        {isLoading ? (
          <>
            <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            Generating...
          </>
        ) : (
          <>
            <WandSparklesIcon className="-ml-1 mr-2 h-5 w-5" />
            Generate
          </>
        )}
      </button>
    </div>
  );
}