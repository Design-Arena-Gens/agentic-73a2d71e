'use client';

import { useState } from 'react';
import { X, Plus, Trash2 } from 'lucide-react';
import type { BrandSettings } from './DesignAgentPlatform';

interface BrandSettingsModalProps {
  settings: BrandSettings;
  onUpdate: (settings: BrandSettings) => void;
  onClose: () => void;
}

export default function BrandSettingsModal({
  settings,
  onUpdate,
  onClose,
}: BrandSettingsModalProps) {
  const [localSettings, setLocalSettings] = useState<BrandSettings>(settings);

  const popularFonts = [
    'Inter',
    'Roboto',
    'Open Sans',
    'Lato',
    'Montserrat',
    'Poppins',
    'Raleway',
    'Playfair Display',
  ];

  const handleAddColor = () => {
    const randomColor = `#${Math.floor(Math.random() * 16777215).toString(16).padStart(6, '0')}`;
    setLocalSettings({
      ...localSettings,
      colors: [...localSettings.colors, randomColor],
    });
  };

  const handleRemoveColor = (index: number) => {
    setLocalSettings({
      ...localSettings,
      colors: localSettings.colors.filter((_, i) => i !== index),
    });
  };

  const handleColorChange = (index: number, color: string) => {
    const newColors = [...localSettings.colors];
    newColors[index] = color;
    setLocalSettings({ ...localSettings, colors: newColors });
  };

  const handleSave = () => {
    onUpdate(localSettings);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div
        className="bg-white rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto"
        role="dialog"
        aria-labelledby="brand-settings-title"
        aria-modal="true"
      >
        {/* Header */}
        <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
          <h2 id="brand-settings-title" className="text-xl font-semibold text-gray-900">
            Brand Settings
          </h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            aria-label="Close modal"
          >
            <X size={20} />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          {/* Brand Colors */}
          <div>
            <label className="block text-sm font-medium text-gray-900 mb-3">
              Brand Colors
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {localSettings.colors.map((color, index) => (
                <div key={index} className="relative group">
                  <input
                    type="color"
                    value={color}
                    onChange={(e) => handleColorChange(index, e.target.value)}
                    className="w-full h-20 rounded-lg cursor-pointer border-2 border-gray-200"
                    aria-label={`Brand color ${index + 1}`}
                  />
                  <input
                    type="text"
                    value={color}
                    onChange={(e) => handleColorChange(index, e.target.value)}
                    className="mt-2 w-full px-2 py-1 text-xs border border-gray-200 rounded text-center"
                    aria-label={`Brand color ${index + 1} hex value`}
                  />
                  {localSettings.colors.length > 1 && (
                    <button
                      onClick={() => handleRemoveColor(index)}
                      className="absolute top-1 right-1 p-1 bg-red-500 text-white rounded opacity-0 group-hover:opacity-100 transition-opacity"
                      aria-label={`Remove color ${index + 1}`}
                    >
                      <Trash2 size={14} />
                    </button>
                  )}
                </div>
              ))}
              {localSettings.colors.length < 6 && (
                <button
                  onClick={handleAddColor}
                  className="h-20 border-2 border-dashed border-gray-300 rounded-lg hover:border-primary hover:bg-primary/5 transition-colors flex items-center justify-center"
                  aria-label="Add color"
                >
                  <Plus size={24} className="text-gray-400" />
                </button>
              )}
            </div>
          </div>

          {/* Primary Font */}
          <div>
            <label
              htmlFor="primary-font"
              className="block text-sm font-medium text-gray-900 mb-2"
            >
              Primary Font
            </label>
            <select
              id="primary-font"
              value={localSettings.primaryFont}
              onChange={(e) =>
                setLocalSettings({ ...localSettings, primaryFont: e.target.value })
              }
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
            >
              {popularFonts.map((font) => (
                <option key={font} value={font}>
                  {font}
                </option>
              ))}
            </select>
          </div>

          {/* Secondary Font */}
          <div>
            <label
              htmlFor="secondary-font"
              className="block text-sm font-medium text-gray-900 mb-2"
            >
              Secondary Font
            </label>
            <select
              id="secondary-font"
              value={localSettings.secondaryFont}
              onChange={(e) =>
                setLocalSettings({ ...localSettings, secondaryFont: e.target.value })
              }
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
            >
              {popularFonts.map((font) => (
                <option key={font} value={font}>
                  {font}
                </option>
              ))}
            </select>
          </div>

          {/* Logo Upload */}
          <div>
            <label className="block text-sm font-medium text-gray-900 mb-2">
              Logo
            </label>
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-primary transition-colors">
              <p className="text-sm text-gray-600 mb-2">
                Click to upload or drag and drop
              </p>
              <p className="text-xs text-gray-500">PNG, JPG, SVG up to 5MB</p>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="sticky bottom-0 bg-gray-50 border-t border-gray-200 px-6 py-4 flex items-center justify-end gap-3">
          <button
            onClick={onClose}
            className="px-4 py-2 text-gray-700 hover:bg-gray-200 rounded-lg transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            className="px-4 py-2 bg-primary text-white hover:bg-primary-dark rounded-lg transition-colors"
          >
            Save Changes
          </button>
        </div>
      </div>
    </div>
  );
}
