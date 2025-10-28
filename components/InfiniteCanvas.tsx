'use client';

import { useRef, useEffect, useState } from 'react';
import { TransformWrapper, TransformComponent } from 'react-zoom-pan-pinch';
import CanvasAsset from './CanvasAsset';
import type { Asset } from './DesignAgentPlatform';

interface InfiniteCanvasProps {
  assets: Asset[];
  selectedAsset: string | null;
  onSelectAsset: (id: string | null) => void;
  onUpdateAsset: (id: string, updates: Partial<Asset>) => void;
}

export default function InfiniteCanvas({
  assets,
  selectedAsset,
  onSelectAsset,
  onUpdateAsset,
}: InfiniteCanvasProps) {
  const canvasRef = useRef<HTMLDivElement>(null);
  const [canvasSize] = useState({ width: 4000, height: 4000 });

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (target.classList.contains('canvas-background')) {
        onSelectAsset(null);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [onSelectAsset]);

  return (
    <div className="flex-1 relative overflow-hidden bg-canvas-bg">
      <TransformWrapper
        initialScale={1}
        minScale={0.1}
        maxScale={4}
        centerOnInit
        limitToBounds={false}
        doubleClick={{ disabled: true }}
      >
        <TransformComponent
          wrapperClass="!w-full !h-full"
          contentClass="canvas-background"
        >
          <div
            ref={canvasRef}
            className="canvas-background relative"
            style={{
              width: `${canvasSize.width}px`,
              height: `${canvasSize.height}px`,
              backgroundImage: `
                linear-gradient(to right, #e0e0e0 1px, transparent 1px),
                linear-gradient(to bottom, #e0e0e0 1px, transparent 1px)
              `,
              backgroundSize: '16px 16px',
            }}
          >
            {assets.map(asset => (
              <CanvasAsset
                key={asset.id}
                asset={asset}
                isSelected={selectedAsset === asset.id}
                onSelect={() => onSelectAsset(asset.id)}
                onUpdate={(updates) => onUpdateAsset(asset.id, updates)}
              />
            ))}
          </div>
        </TransformComponent>
      </TransformWrapper>

      {/* Canvas Controls Info */}
      <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-2 rounded-lg shadow-md text-xs text-gray-600">
        <p><kbd className="px-1.5 py-0.5 bg-gray-100 rounded">Scroll</kbd> to zoom</p>
        <p><kbd className="px-1.5 py-0.5 bg-gray-100 rounded">Drag</kbd> to pan</p>
      </div>
    </div>
  );
}
