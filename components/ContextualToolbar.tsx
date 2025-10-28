'use client';

import { Copy, Trash2, RotateCw, Lock, Unlock, Edit3, Maximize2 } from 'lucide-react';
import type { Asset } from './DesignAgentPlatform';

interface ContextualToolbarProps {
  asset: Asset;
  onUpdate: (updates: Partial<Asset>) => void;
  onDuplicate: () => void;
  onDelete: () => void;
}

export default function ContextualToolbar({
  asset,
  onUpdate,
  onDuplicate,
  onDelete,
}: ContextualToolbarProps) {
  const handleRotate = () => {
    onUpdate({ rotation: (asset.rotation + 45) % 360 });
  };

  const handleToggleLock = () => {
    onUpdate({ locked: !asset.locked });
  };

  const handleScale = () => {
    onUpdate({
      size: {
        width: asset.size.width * 1.2,
        height: asset.size.height * 1.2,
      },
    });
  };

  return (
    <div className="absolute top-4 left-1/2 -translate-x-1/2 bg-white shadow-lg rounded-lg border border-gray-200 px-2 py-2 flex items-center gap-1 z-10">
      <button
        onClick={onDuplicate}
        className="p-2 hover:bg-gray-100 rounded transition-colors"
        title="Duplicate"
        aria-label="Duplicate asset"
      >
        <Copy size={18} />
      </button>

      <button
        onClick={handleRotate}
        className="p-2 hover:bg-gray-100 rounded transition-colors"
        title="Rotate 45°"
        aria-label="Rotate asset"
      >
        <RotateCw size={18} />
      </button>

      <button
        onClick={handleScale}
        className="p-2 hover:bg-gray-100 rounded transition-colors"
        title="Scale up"
        aria-label="Scale asset"
      >
        <Maximize2 size={18} />
      </button>

      <button
        onClick={handleToggleLock}
        className="p-2 hover:bg-gray-100 rounded transition-colors"
        title={asset.locked ? 'Unlock' : 'Lock'}
        aria-label={asset.locked ? 'Unlock asset' : 'Lock asset'}
      >
        {asset.locked ? <Unlock size={18} /> : <Lock size={18} />}
      </button>

      <div className="w-px h-6 bg-gray-300 mx-1" />

      <button
        className="p-2 hover:bg-gray-100 rounded transition-colors"
        title="Edit"
        aria-label="Edit asset"
      >
        <Edit3 size={18} />
      </button>

      <button
        onClick={onDelete}
        className="p-2 hover:bg-red-50 text-red-600 rounded transition-colors"
        title="Delete"
        aria-label="Delete asset"
      >
        <Trash2 size={18} />
      </button>

      {/* Asset Info */}
      <div className="ml-2 pl-2 border-l border-gray-300 text-xs text-gray-600">
        <span className="capitalize">{asset.type}</span>
        <span className="mx-1">•</span>
        <span>{Math.round(asset.size.width)} × {Math.round(asset.size.height)}</span>
      </div>
    </div>
  );
}
