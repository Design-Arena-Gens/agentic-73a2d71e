'use client';

import { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import type { Asset } from './DesignAgentPlatform';

interface CanvasAssetProps {
  asset: Asset;
  isSelected: boolean;
  onSelect: () => void;
  onUpdate: (updates: Partial<Asset>) => void;
}

export default function CanvasAsset({
  asset,
  isSelected,
  onSelect,
  onUpdate,
}: CanvasAssetProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [isResizing, setIsResizing] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
  const assetRef = useRef<HTMLDivElement>(null);

  const handleMouseDown = (e: React.MouseEvent) => {
    if (asset.locked) return;
    e.stopPropagation();
    onSelect();
    setIsDragging(true);
    setDragStart({
      x: e.clientX - asset.position.x,
      y: e.clientY - asset.position.y,
    });
  };

  const handleResizeMouseDown = (e: React.MouseEvent) => {
    if (asset.locked) return;
    e.stopPropagation();
    onSelect();
    setIsResizing(true);
  };

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (isDragging) {
        onUpdate({
          position: {
            x: e.clientX - dragStart.x,
            y: e.clientY - dragStart.y,
          },
        });
      } else if (isResizing && assetRef.current) {
        const rect = assetRef.current.getBoundingClientRect();
        const newWidth = Math.max(50, e.clientX - rect.left);
        const newHeight = Math.max(50, e.clientY - rect.top);
        onUpdate({
          size: { width: newWidth, height: newHeight },
        });
      }
    };

    const handleMouseUp = () => {
      setIsDragging(false);
      setIsResizing(false);
    };

    if (isDragging || isResizing) {
      document.addEventListener('mousemove', handleMouseMove);
      document.addEventListener('mouseup', handleMouseUp);
      return () => {
        document.removeEventListener('mousemove', handleMouseMove);
        document.removeEventListener('mouseup', handleMouseUp);
      };
    }
  }, [isDragging, isResizing, dragStart, onUpdate]);

  const getAssetBackground = () => {
    switch (asset.type) {
      case 'image':
        return 'bg-gradient-to-br from-blue-400 to-purple-500';
      case 'video':
        return 'bg-gradient-to-br from-red-400 to-pink-500';
      case '3d':
        return 'bg-gradient-to-br from-green-400 to-teal-500';
      case 'text':
        return 'bg-white';
      default:
        return 'bg-gray-300';
    }
  };

  return (
    <motion.div
      ref={assetRef}
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3 }}
      className={`absolute ${asset.locked ? 'cursor-not-allowed' : 'cursor-move'} ${
        isSelected ? 'ring-2 ring-primary ring-offset-2' : ''
      }`}
      style={{
        left: `${asset.position.x}px`,
        top: `${asset.position.y}px`,
        width: `${asset.size.width}px`,
        height: `${asset.size.height}px`,
        transform: `rotate(${asset.rotation}deg)`,
        transformOrigin: 'center',
      }}
      onMouseDown={handleMouseDown}
      role="button"
      tabIndex={0}
      aria-label={`${asset.type} asset`}
    >
      <div
        className={`w-full h-full rounded-lg shadow-lg ${getAssetBackground()} flex items-center justify-center text-white font-bold text-4xl overflow-hidden`}
      >
        {asset.type === 'text' ? (
          <div className="text-gray-900 p-4 text-base whitespace-pre-wrap">
            {asset.content}
          </div>
        ) : (
          <div className="text-center">
            <div className="text-6xl">{asset.content}</div>
            <div className="text-sm mt-2 capitalize">{asset.type}</div>
          </div>
        )}
      </div>

      {/* Resize Handle */}
      {isSelected && !asset.locked && (
        <div
          className="absolute bottom-0 right-0 w-4 h-4 bg-primary rounded-tl cursor-nwse-resize"
          onMouseDown={handleResizeMouseDown}
          role="button"
          aria-label="Resize handle"
        />
      )}

      {/* Lock Indicator */}
      {asset.locked && (
        <div className="absolute top-2 right-2 bg-gray-800 text-white px-2 py-1 rounded text-xs">
          🔒
        </div>
      )}
    </motion.div>
  );
}
