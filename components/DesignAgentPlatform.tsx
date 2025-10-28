'use client';

import { useState } from 'react';
import InfiniteCanvas from './InfiniteCanvas';
import Sidebar from './Sidebar';
import ConversationalInput from './ConversationalInput';
import ContextualToolbar from './ContextualToolbar';
import BrandSettingsModal from './BrandSettingsModal';
import { Menu, Settings } from 'lucide-react';

export interface Asset {
  id: string;
  type: 'image' | 'video' | '3d' | 'text';
  position: { x: number; y: number };
  size: { width: number; height: number };
  content: string;
  rotation: number;
  locked: boolean;
}

export interface BrandSettings {
  colors: string[];
  primaryFont: string;
  secondaryFont: string;
  logo?: string;
}

export interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

export default function DesignAgentPlatform() {
  const [assets, setAssets] = useState<Asset[]>([]);
  const [selectedAsset, setSelectedAsset] = useState<string | null>(null);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [brandSettingsOpen, setBrandSettingsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      role: 'assistant',
      content: 'Welcome to Design Agent! I can help you create images, videos, 3D models, and more. What would you like to create today?',
      timestamp: new Date(),
    }
  ]);
  const [brandSettings, setBrandSettings] = useState<BrandSettings>({
    colors: ['#2563eb', '#10b981', '#f59e0b'],
    primaryFont: 'Inter',
    secondaryFont: 'Roboto',
  });

  const handleSendMessage = (content: string) => {
    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content,
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMessage]);

    // Simulate AI response
    setTimeout(() => {
      const aiResponse: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: generateAIResponse(content),
        timestamp: new Date(),
      };
      setMessages(prev => [...prev, aiResponse]);

      // Generate asset based on message
      generateAssetFromPrompt(content);
    }, 1000);
  };

  const generateAIResponse = (prompt: string): string => {
    const lowerPrompt = prompt.toLowerCase();

    if (lowerPrompt.includes('logo')) {
      return "I've created a logo concept for you on the canvas. You can resize, rotate, and refine it using the toolbar. Would you like me to create variations?";
    } else if (lowerPrompt.includes('poster')) {
      return "I've generated a poster design based on your description. Feel free to adjust the elements or ask me to regenerate with different styles.";
    } else if (lowerPrompt.includes('3d') || lowerPrompt.includes('model')) {
      return "I've created a 3D model preview. You can rotate and scale it on the canvas. Would you like to adjust the materials or lighting?";
    } else if (lowerPrompt.includes('video')) {
      return "I've generated a video concept. You can trim, adjust timing, and add effects using the contextual toolbar.";
    } else if (lowerPrompt.includes('brand') || lowerPrompt.includes('package')) {
      return "I'm creating a complete brand package with logo, color palette, typography guide, and social media templates. This will take a moment...";
    } else if (lowerPrompt.includes('price') || lowerPrompt.includes('list')) {
      return "I've created a price list template. You can edit the items and prices directly on the canvas.";
    }

    return "I've generated the visual based on your request. You can select it to edit, duplicate, or refine it further. What would you like to adjust?";
  };

  const generateAssetFromPrompt = (prompt: string) => {
    const lowerPrompt = prompt.toLowerCase();
    let assetType: Asset['type'] = 'image';
    let content = '🎨';

    if (lowerPrompt.includes('3d') || lowerPrompt.includes('model')) {
      assetType = '3d';
      content = '🧊';
    } else if (lowerPrompt.includes('video')) {
      assetType = 'video';
      content = '🎬';
    } else if (lowerPrompt.includes('logo')) {
      content = '🌟';
    } else if (lowerPrompt.includes('poster')) {
      content = '📊';
    } else if (lowerPrompt.includes('text') || lowerPrompt.includes('typography')) {
      assetType = 'text';
      content = 'Sample Text';
    }

    const newAsset: Asset = {
      id: Date.now().toString(),
      type: assetType,
      position: {
        x: Math.random() * 400 + 100,
        y: Math.random() * 300 + 100
      },
      size: { width: 200, height: 200 },
      content,
      rotation: 0,
      locked: false,
    };

    setAssets(prev => [...prev, newAsset]);
    setSelectedAsset(newAsset.id);
  };

  const handleUpdateAsset = (id: string, updates: Partial<Asset>) => {
    setAssets(prev =>
      prev.map(asset =>
        asset.id === id ? { ...asset, ...updates } : asset
      )
    );
  };

  const handleDuplicateAsset = () => {
    if (!selectedAsset) return;
    const asset = assets.find(a => a.id === selectedAsset);
    if (!asset) return;

    const newAsset: Asset = {
      ...asset,
      id: Date.now().toString(),
      position: {
        x: asset.position.x + 20,
        y: asset.position.y + 20,
      },
    };

    setAssets(prev => [...prev, newAsset]);
    setSelectedAsset(newAsset.id);
  };

  const handleDeleteAsset = () => {
    if (!selectedAsset) return;
    setAssets(prev => prev.filter(a => a.id !== selectedAsset));
    setSelectedAsset(null);
  };

  const handleExportCanvas = (format: string) => {
    alert(`Exporting canvas as ${format}. In a production environment, this would generate the actual file.`);
  };

  const handleGenerateBrandPackage = () => {
    const brandAssets = [
      { type: 'Logo', emoji: '🏢', x: 100, y: 100 },
      { type: 'Color Palette', emoji: '🎨', x: 350, y: 100 },
      { type: 'Typography Guide', emoji: '📝', x: 100, y: 350 },
      { type: 'Social Media Template', emoji: '📱', x: 350, y: 350 },
    ];

    const newAssets: Asset[] = brandAssets.map((item, idx) => ({
      id: `brand-${Date.now()}-${idx}`,
      type: 'image' as const,
      position: { x: item.x, y: item.y },
      size: { width: 200, height: 200 },
      content: `${item.emoji}\n${item.type}`,
      rotation: 0,
      locked: false,
    }));

    setAssets(prev => [...prev, ...newAssets]);

    const successMessage: Message = {
      id: Date.now().toString(),
      role: 'assistant',
      content: 'Brand package generated! I\'ve created a logo, color palette, typography guide, and social media templates on the canvas.',
      timestamp: new Date(),
    };
    setMessages(prev => [...prev, successMessage]);
  };

  return (
    <div className="h-screen w-screen flex flex-col bg-white">
      {/* Header */}
      <header className="h-14 bg-white border-b border-gray-200 flex items-center justify-between px-4 z-20">
        <div className="flex items-center gap-4">
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="lg:hidden p-2 hover:bg-gray-100 rounded-lg transition-colors"
            aria-label="Toggle sidebar"
          >
            <Menu size={20} />
          </button>
          <h1 className="text-xl font-semibold text-gray-900">Design Agent</h1>
        </div>
        <button
          onClick={() => setBrandSettingsOpen(true)}
          className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          aria-label="Brand settings"
        >
          <Settings size={20} />
        </button>
      </header>

      <div className="flex-1 flex overflow-hidden">
        {/* Sidebar */}
        <Sidebar
          isOpen={sidebarOpen}
          onClose={() => setSidebarOpen(false)}
          onExport={handleExportCanvas}
          onGenerateBrandPackage={handleGenerateBrandPackage}
          brandSettings={brandSettings}
        />

        {/* Main Canvas Area */}
        <main className="flex-1 flex flex-col relative">
          <InfiniteCanvas
            assets={assets}
            selectedAsset={selectedAsset}
            onSelectAsset={setSelectedAsset}
            onUpdateAsset={handleUpdateAsset}
          />

          {/* Contextual Toolbar */}
          {selectedAsset && (
            <ContextualToolbar
              asset={assets.find(a => a.id === selectedAsset)!}
              onUpdate={(updates) => handleUpdateAsset(selectedAsset, updates)}
              onDuplicate={handleDuplicateAsset}
              onDelete={handleDeleteAsset}
            />
          )}

          {/* Conversational Input */}
          <ConversationalInput
            messages={messages}
            onSendMessage={handleSendMessage}
          />
        </main>
      </div>

      {/* Brand Settings Modal */}
      {brandSettingsOpen && (
        <BrandSettingsModal
          settings={brandSettings}
          onUpdate={setBrandSettings}
          onClose={() => setBrandSettingsOpen(false)}
        />
      )}
    </div>
  );
}
