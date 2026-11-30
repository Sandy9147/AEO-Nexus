'use client';

import * as React from 'react';
import { StudioDefinition } from '../../studios/studio-registry';
import { StudioWorkspaceHeader } from '../studio-workspace-header';
import { Button } from '../button';
import {
  Sparkles,
  Image as ImageIcon,
  Layers,
  CheckCircle,
} from 'lucide-react';

export interface CreativeGenerationTemplateProps {
  studio: StudioDefinition;
}

const ASPECT_RATIOS = [
  { label: '1:1 Square', value: '1:1', desc: 'Social & Avatar' },
  { label: '16:9 Wide', value: '16:9', desc: 'Landscape & Video' },
  { label: '9:16 Vertical', value: '9:16', desc: 'Shorts & Stories' },
  { label: '4:5 Portrait', value: '4:5', desc: 'Feed & Editorial' },
];

const STYLE_PRESETS = [
  'Photorealistic',
  'Cinematic 35mm',
  '3D Isometric',
  'Vector Minimalist',
  'Cyberpunk Neon',
  'Editorial Fashion',
  'Watercolor Art',
  'Dark Fantasy',
];

export function CreativeGenerationWorkspaceTemplate({
  studio,
}: CreativeGenerationTemplateProps) {
  const [prompt, setPrompt] = React.useState('');
  const [negativePrompt, setNegativePrompt] = React.useState('');
  const [aspectRatio, setAspectRatio] = React.useState('1:1');
  const [selectedStyle, setSelectedStyle] = React.useState('Photorealistic');
  const [activeTab, setActiveTab] = React.useState('Generation Studio');
  const [feedbackMessage, setFeedbackMessage] = React.useState<string | null>(null);

  const handleValidateParameters = () => {
    if (!prompt.trim()) return;
    setFeedbackMessage(
      `Parameters validated: Style "${selectedStyle}", Aspect Ratio "${aspectRatio}". Generation engine connection scheduled for future release (${studio.badge || 'Roadmap'}).`
    );
  };

  return (
    <div className="flex flex-col h-[calc(100vh-4rem)] bg-nexus-bg">
      <StudioWorkspaceHeader
        studio={studio}
        activeTab={activeTab}
        onTabChange={setActiveTab}
        tabs={['Generation Studio', 'Style Presets', 'Parameters & Seed']}
        onActionClick={(actionId) => {
          if (actionId === 'generate-image' || actionId === 'render-video' || actionId === 'synthesize-voice') {
            handleValidateParameters();
          } else if (actionId === 'reset-image') {
            setPrompt('');
            setNegativePrompt('');
            setFeedbackMessage(null);
          }
        }}
      />

      {/* Status Notice */}
      <div className="px-4 py-2 bg-[#EFF7F5] border-b border-[#DCEFE9] flex items-center justify-between text-xs text-[#087F75]">
        <div className="flex items-center gap-2">
          <Sparkles className="w-4 h-4 shrink-0" />
          <span>
            <strong>Creative Generation Template:</strong> Parameter docking and layout preview. Generation engines connect in Wave 2/3.
          </span>
        </div>
        <span className="font-semibold text-[11px] px-2 py-0.5 rounded-full bg-white border border-[#DCEFE9]">
          Status: {studio.status.toUpperCase()}
        </span>
      </div>

      {feedbackMessage && (
        <div className="mx-4 sm:mx-6 mt-4 p-3 bg-white border border-[#DCEFE9] rounded-xl text-xs text-[#087F75] flex items-center justify-between shadow-xs">
          <div className="flex items-center gap-2">
            <CheckCircle className="w-4 h-4 text-[#16865D] shrink-0" />
            <span>{feedbackMessage}</span>
          </div>
          <button
            type="button"
            onClick={() => setFeedbackMessage(null)}
            className="text-[11px] font-semibold hover:underline"
          >
            Dismiss
          </button>
        </div>
      )}

      {/* Main Two-Pane Generation Workspace */}
      <div className="flex-1 flex flex-col lg:flex-row overflow-hidden p-4 sm:p-6 gap-6">
        {/* Left Parameters Dock */}
        <aside className="w-full lg:w-96 bg-white border border-[#E6EBE9] rounded-2xl p-4 sm:p-5 flex flex-col justify-between shadow-xs overflow-y-auto shrink-0">
          <div className="space-y-4">
            <div>
              <label className="text-xs font-bold text-[#17212B]">Prompt Description</label>
              <textarea
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder={`Describe the visual or media you want ${studio.name} to compose...`}
                rows={3}
                className="w-full mt-1.5 p-3 text-xs bg-[#FAFBFA] border border-[#E6EBE9] rounded-xl text-[#17212B] placeholder-[#667085] focus:outline-none focus:ring-1 focus:ring-[#087F75] focus:border-[#087F75] transition"
              />
            </div>

            <div>
              <label className="text-xs font-bold text-[#17212B]">Negative Prompt Filter</label>
              <input
                type="text"
                value={negativePrompt}
                onChange={(e) => setNegativePrompt(e.target.value)}
                placeholder="Blurry, low quality, distorted, extra limbs..."
                className="w-full mt-1.5 px-3 py-2 text-xs bg-[#FAFBFA] border border-[#E6EBE9] rounded-xl text-[#17212B] placeholder-[#667085] focus:outline-none focus:ring-1 focus:ring-[#087F75] focus:border-[#087F75] transition"
              />
            </div>

            <div>
              <label className="text-xs font-bold text-[#17212B]">Aspect Ratio</label>
              <div className="grid grid-cols-2 gap-2 mt-1.5">
                {ASPECT_RATIOS.map((ratio) => (
                  <button
                    key={ratio.value}
                    type="button"
                    onClick={() => setAspectRatio(ratio.value)}
                    className={`p-2.5 rounded-xl border text-left transition ${
                      aspectRatio === ratio.value
                        ? 'border-[#087F75] bg-[#EFF7F5] text-[#087F75]'
                        : 'border-[#E6EBE9] bg-[#FAFBFA] text-[#667085] hover:border-[#087F75]/40'
                    }`}
                  >
                    <div className="font-semibold text-xs text-[#17212B]">{ratio.label}</div>
                    <div className="text-[10px] text-[#667085]">{ratio.desc}</div>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="text-xs font-bold text-[#17212B]">Style Preset</label>
              <div className="flex flex-wrap gap-1.5 mt-1.5">
                {STYLE_PRESETS.map((style) => (
                  <button
                    key={style}
                    type="button"
                    onClick={() => setSelectedStyle(style)}
                    className={`px-2.5 py-1 rounded-lg text-xs font-medium transition ${
                      selectedStyle === style
                        ? 'bg-[#087F75] text-white shadow-xs font-semibold'
                        : 'bg-[#FAFBFA] border border-[#E6EBE9] text-[#667085] hover:bg-[#EFF7F5] hover:text-[#087F75]'
                    }`}
                  >
                    {style}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-[#E6EBE9] space-y-2">
            <div className="flex items-center justify-between text-xs text-[#667085]">
              <span>Estimated Cost</span>
              <span className="font-semibold text-[#087F75]">{studio.defaultCreditsCost}</span>
            </div>
            <Button
              onClick={handleValidateParameters}
              disabled={!prompt.trim()}
              className="w-full bg-[#087F75] hover:bg-[#06635B] text-white text-xs py-2.5"
            >
              <span>Validate Parameters ({aspectRatio})</span>
            </Button>
          </div>
        </aside>

        {/* Right Asset Preview Viewport (Empty State Template) */}
        <div className="flex-1 bg-white border border-[#E6EBE9] rounded-2xl p-6 shadow-xs flex flex-col justify-center items-center text-center space-y-4">
          <div className="w-16 h-16 rounded-2xl bg-[#EFF7F5] border border-[#DCEFE9] flex items-center justify-center text-[#087F75]">
            <ImageIcon className="w-8 h-8" />
          </div>
          <div className="space-y-1 max-w-sm">
            <h3 className="font-bold text-base text-[#17212B]">Asset Viewport Canvas</h3>
            <p className="text-xs text-[#667085] leading-relaxed">
              No media rendered yet. Configure your prompt, aspect ratio, and style preset on the left.
              Media generation pipelines connect in subsequent engineering waves.
            </p>
          </div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FAFBFA] border border-[#E6EBE9] text-[11px] text-[#667085]">
            <Layers className="w-3.5 h-3.5 text-[#087F75]" />
            <span>Target Aspect Ratio: {aspectRatio}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
