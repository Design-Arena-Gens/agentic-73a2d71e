'use client';

import { useState } from 'react';
import {
  X,
  Image,
  Video,
  Box,
  Type,
  Download,
  Sparkles,
  DollarSign,
  FileText,
  Package,
  ChevronDown,
  ChevronRight,
} from 'lucide-react';
import type { BrandSettings } from './DesignAgentPlatform';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
  onExport: (format: string) => void;
  onGenerateBrandPackage: () => void;
  brandSettings: BrandSettings;
}

export default function Sidebar({
  isOpen,
  onClose,
  onExport,
  onGenerateBrandPackage,
  brandSettings,
}: SidebarProps) {
  const [expandedSection, setExpandedSection] = useState<string | null>('create');

  const toggleSection = (section: string) => {
    setExpandedSection(expandedSection === section ? null : section);
  };

  const assetTypes = [
    { icon: Image, label: 'Image', description: 'Generate images from text' },
    { icon: Video, label: 'Video', description: 'Create video content' },
    { icon: Box, label: '3D Model', description: 'Design 3D objects' },
    { icon: Type, label: 'Text', description: 'Add typography' },
  ];

  const tools = [
    { icon: DollarSign, label: 'Price List Generator', description: 'Create pricing tables' },
    { icon: FileText, label: 'Poster Designer', description: 'Design promotional posters' },
    { icon: Package, label: 'Brand Package Creator', description: 'Generate complete brand kits' },
  ];

  const exportFormats = ['PNG', 'JPG', 'SVG', 'PDF', 'MP4', 'GLB'];

  return (
    <>
      {/* Overlay for mobile */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-20 lg:hidden"
          onClick={onClose}
          aria-hidden="true"
        />
      )}

      {/* Sidebar */}
      <aside
        className={`
          fixed lg:relative top-0 left-0 h-full w-80 bg-white border-r border-gray-200 z-30
          transform transition-transform duration-300 ease-in-out overflow-y-auto scrollbar-hide
          ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
        `}
        aria-label="Sidebar navigation"
      >
        <div className="p-4">
          {/* Close button for mobile */}
          <button
            onClick={onClose}
            className="lg:hidden absolute top-4 right-4 p-2 hover:bg-gray-100 rounded-lg"
            aria-label="Close sidebar"
          >
            <X size={20} />
          </button>

          {/* Create Assets Section */}
          <div className="mb-6">
            <button
              onClick={() => toggleSection('create')}
              className="w-full flex items-center justify-between p-2 hover:bg-gray-50 rounded-lg"
            >
              <h2 className="font-semibold text-gray-900 flex items-center gap-2">
                <Sparkles size={18} />
                Create Assets
              </h2>
              {expandedSection === 'create' ? (
                <ChevronDown size={18} />
              ) : (
                <ChevronRight size={18} />
              )}
            </button>

            {expandedSection === 'create' && (
              <div className="mt-2 space-y-2">
                {assetTypes.map((asset) => (
                  <button
                    key={asset.label}
                    className="w-full p-3 text-left hover:bg-gray-50 rounded-lg border border-gray-200 transition-colors group"
                  >
                    <div className="flex items-start gap-3">
                      <asset.icon
                        size={20}
                        className="text-gray-600 group-hover:text-primary mt-0.5"
                      />
                      <div>
                        <div className="font-medium text-sm text-gray-900">
                          {asset.label}
                        </div>
                        <div className="text-xs text-gray-500 mt-0.5">
                          {asset.description}
                        </div>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Specialized Tools Section */}
          <div className="mb-6">
            <button
              onClick={() => toggleSection('tools')}
              className="w-full flex items-center justify-between p-2 hover:bg-gray-50 rounded-lg"
            >
              <h2 className="font-semibold text-gray-900 flex items-center gap-2">
                <Package size={18} />
                Specialized Tools
              </h2>
              {expandedSection === 'tools' ? (
                <ChevronDown size={18} />
              ) : (
                <ChevronRight size={18} />
              )}
            </button>

            {expandedSection === 'tools' && (
              <div className="mt-2 space-y-2">
                {tools.map((tool) => (
                  <button
                    key={tool.label}
                    className="w-full p-3 text-left hover:bg-gray-50 rounded-lg border border-gray-200 transition-colors group"
                  >
                    <div className="flex items-start gap-3">
                      <tool.icon
                        size={20}
                        className="text-gray-600 group-hover:text-primary mt-0.5"
                      />
                      <div>
                        <div className="font-medium text-sm text-gray-900">
                          {tool.label}
                        </div>
                        <div className="text-xs text-gray-500 mt-0.5">
                          {tool.description}
                        </div>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Brand Package Action */}
          <div className="mb-6">
            <button
              onClick={onGenerateBrandPackage}
              className="w-full p-4 bg-primary text-white rounded-lg hover:bg-primary-dark transition-colors flex items-center justify-center gap-2 font-medium"
            >
              <Sparkles size={20} />
              Generate Brand Package
            </button>
          </div>

          {/* Current Brand Settings Preview */}
          <div className="mb-6 p-4 bg-gray-50 rounded-lg">
            <h3 className="font-semibold text-sm text-gray-900 mb-3">
              Current Brand
            </h3>
            <div className="space-y-2">
              <div>
                <p className="text-xs text-gray-600 mb-1">Colors</p>
                <div className="flex gap-2">
                  {brandSettings.colors.map((color, idx) => (
                    <div
                      key={idx}
                      className="w-8 h-8 rounded border border-gray-200"
                      style={{ backgroundColor: color }}
                      aria-label={`Brand color ${idx + 1}`}
                    />
                  ))}
                </div>
              </div>
              <div>
                <p className="text-xs text-gray-600">Primary Font</p>
                <p className="text-sm font-medium text-gray-900">
                  {brandSettings.primaryFont}
                </p>
              </div>
            </div>
          </div>

          {/* Export Section */}
          <div className="mb-6">
            <button
              onClick={() => toggleSection('export')}
              className="w-full flex items-center justify-between p-2 hover:bg-gray-50 rounded-lg"
            >
              <h2 className="font-semibold text-gray-900 flex items-center gap-2">
                <Download size={18} />
                Export
              </h2>
              {expandedSection === 'export' ? (
                <ChevronDown size={18} />
              ) : (
                <ChevronRight size={18} />
              )}
            </button>

            {expandedSection === 'export' && (
              <div className="mt-2 grid grid-cols-3 gap-2">
                {exportFormats.map((format) => (
                  <button
                    key={format}
                    onClick={() => onExport(format)}
                    className="p-2 text-sm hover:bg-gray-50 rounded-lg border border-gray-200 transition-colors"
                  >
                    {format}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </aside>
    </>
  );
}
