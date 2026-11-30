'use client';

import React, { useState, useMemo, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import {
  ALL_STUDIOS,
  STUDIO_PILLARS,
  StudioDefinition,
  StudioPillar,
  StudioStatus,
  StudioCard,
  Breadcrumbs,
  EmptyState,
  getStudiosByPillar,
} from '@aeo-nexus/ui';
import { CustomerShell } from '../../components/layout/customer-shell';
import {
  Search,
  Sparkles,
  Filter,
  Layers,
  Cpu,
  Zap,
  Clock,
} from 'lucide-react';

const PILLARS_LIST: { label: string; value: StudioPillar | 'All' }[] = [
  { label: 'All Studios', value: 'All' },
  ...STUDIO_PILLARS.map((p) => ({ label: p, value: p })),
];

function StudiosCatalogContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const initialPillar = searchParams.get('pillar') as StudioPillar | null;

  const [selectedPillar, setSelectedPillar] = useState<StudioPillar | 'All'>(
    initialPillar && STUDIO_PILLARS.includes(initialPillar) ? initialPillar : 'All'
  );
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedStatus, setSelectedStatus] = useState<StudioStatus | 'all'>('all');

  const filteredStudios = useMemo(() => {
    return ALL_STUDIOS.filter((studio: StudioDefinition) => {
      // Pillar filter
      if (selectedPillar !== 'All' && studio.pillar !== selectedPillar) {
        return false;
      }

      // Status filter
      if (selectedStatus !== 'all' && studio.status !== selectedStatus) {
        return false;
      }

      // Search query
      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase();
        const matchesName = studio.name.toLowerCase().includes(query);
        const matchesTagline = studio.tagline.toLowerCase().includes(query);
        const matchesDesc = studio.description.toLowerCase().includes(query);
        const matchesEngines = studio.supportedEngines.some((e: string) => e.toLowerCase().includes(query));
        const matchesFeatures = studio.keyFeatures.some((f: string) => f.toLowerCase().includes(query));
        return matchesName || matchesTagline || matchesDesc || matchesEngines || matchesFeatures;
      }

      return true;
    });
  }, [selectedPillar, selectedStatus, searchQuery]);

  // Derived counts strictly from registry
  const totalCount = ALL_STUDIOS.length;
  const previewCount = ALL_STUDIOS.filter((s) => s.status === 'preview').length;
  const plannedCount = ALL_STUDIOS.filter((s) => s.status === 'planned').length;
  const availableCount = ALL_STUDIOS.filter((s) => s.status === 'available').length;

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      {/* Breadcrumb Trail */}
      <Breadcrumbs
        items={[
          { label: 'Dashboard', href: '/dashboard' },
          { label: 'AI Studios', href: '/studios' },
        ]}
      />

      {/* Header Banner */}
      <div className="bg-gradient-to-r from-white via-[#EFF7F5]/40 to-white border border-[#E6EBE9] rounded-2xl p-6 sm:p-8 shadow-xs">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2 max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#EFF7F5] border border-[#DCEFE9] text-[#087F75] text-xs font-semibold">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Full 28-Studio Suite</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#17212B]">
              AI Studios Directory
            </h1>
            <p className="text-sm text-[#667085] leading-relaxed">
              Explore all 28 specialized, non-generic AI studios organized across 5 core pillars.
              Each studio is paired with one of 8 tailored ergonomic workspace templates to support creator and business workflows.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-2 gap-3 text-left">
            <div className="bg-white border border-[#E6EBE9] rounded-xl p-3 shadow-xs">
              <div className="flex items-center gap-2 text-[#087F75] font-bold text-lg">
                <Layers className="w-4 h-4" />
                <span>{totalCount}</span>
              </div>
              <p className="text-[11px] text-[#667085] font-medium">Studios</p>
            </div>
            <div className="bg-white border border-[#E6EBE9] rounded-xl p-3 shadow-xs">
              <div className="flex items-center gap-2 text-[#087F75] font-bold text-lg">
                <Cpu className="w-4 h-4" />
                <span>8</span>
              </div>
              <p className="text-[11px] text-[#667085] font-medium">Workspace Templates</p>
            </div>
            <div className="bg-white border border-[#E6EBE9] rounded-xl p-3 shadow-xs">
              <div className="flex items-center gap-2 text-[#087F75] font-bold text-lg">
                <Zap className="w-4 h-4" />
                <span>5</span>
              </div>
              <p className="text-[11px] text-[#667085] font-medium">Core Pillars</p>
            </div>
            <div className="bg-white border border-[#E6EBE9] rounded-xl p-3 shadow-xs">
              <div className="flex items-center gap-2 text-[#087F75] font-bold text-lg">
                <Clock className="w-4 h-4" />
                <span>{previewCount}</span>
              </div>
              <p className="text-[11px] text-[#667085] font-medium">MVP Previews</p>
            </div>
          </div>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-white border border-[#E6EBE9] rounded-2xl p-4 shadow-xs space-y-4">
        {/* Pillar Filter Tabs */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
          {PILLARS_LIST.map((pillar) => {
            const count =
              pillar.value === 'All'
                ? ALL_STUDIOS.length
                : getStudiosByPillar(pillar.value).length;
            const isSelected = selectedPillar === pillar.value;

            return (
              <button
                key={pillar.value}
                type="button"
                onClick={() => setSelectedPillar(pillar.value)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-medium transition-all whitespace-nowrap flex items-center gap-1.5 ${
                  isSelected
                    ? 'bg-[#087F75] text-white shadow-xs font-semibold'
                    : 'bg-[#FAFBFA] border border-[#E6EBE9] text-[#667085] hover:bg-[#EFF7F5] hover:text-[#087F75]'
                }`}
              >
                <span>{pillar.label}</span>
                <span
                  className={`text-[10px] px-1.5 py-0.2 rounded-full font-bold ${
                    isSelected ? 'bg-white/25 text-white' : 'bg-white text-[#667085]'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Search & Status Filters */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 pt-2 border-t border-[#E6EBE9]">
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 text-[#667085] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search studios by title, engines, features..."
              className="w-full pl-9 pr-3.5 py-2 text-xs bg-[#FAFBFA] border border-[#E6EBE9] rounded-xl text-[#17212B] placeholder-[#667085] focus:outline-none focus:ring-1 focus:ring-[#087F75] focus:border-[#087F75] transition"
            />
          </div>

          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1 text-xs text-[#667085] mr-1">
              <Filter className="w-3.5 h-3.5" />
              <span>Status:</span>
            </div>
            <button
              type="button"
              onClick={() => setSelectedStatus('all')}
              className={`px-2.5 py-1 rounded-lg text-xs font-medium transition ${
                selectedStatus === 'all'
                  ? 'bg-[#EFF7F5] text-[#087F75] font-semibold'
                  : 'text-[#667085] hover:text-[#17212B]'
              }`}
            >
              All ({totalCount})
            </button>
            {availableCount > 0 && (
              <button
                type="button"
                onClick={() => setSelectedStatus('available')}
                className={`px-2.5 py-1 rounded-lg text-xs font-medium transition ${
                  selectedStatus === 'available'
                    ? 'bg-[#EFF7F5] text-[#087F75] font-semibold'
                    : 'text-[#667085] hover:text-[#17212B]'
                }`}
              >
                Available ({availableCount})
              </button>
            )}
            <button
              type="button"
              onClick={() => setSelectedStatus('preview')}
              className={`px-2.5 py-1 rounded-lg text-xs font-medium transition ${
                selectedStatus === 'preview'
                  ? 'bg-[#EFF7F5] text-[#087F75] font-semibold'
                  : 'text-[#667085] hover:text-[#17212B]'
              }`}
            >
              MVP Preview ({previewCount})
            </button>
            <button
              type="button"
              onClick={() => setSelectedStatus('planned')}
              className={`px-2.5 py-1 rounded-lg text-xs font-medium transition ${
                selectedStatus === 'planned'
                  ? 'bg-[#EFF7F5] text-[#087F75] font-semibold'
                  : 'text-[#667085] hover:text-[#17212B]'
              }`}
            >
              Roadmap ({plannedCount})
            </button>
          </div>
        </div>
      </div>

      {/* Studio Cards Grid */}
      {filteredStudios.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredStudios.map((studio: StudioDefinition) => (
            <StudioCard
              key={studio.id}
              studio={studio}
              onLaunch={(s: StudioDefinition) => router.push(s.route)}
            />
          ))}
        </div>
      ) : (
        <EmptyState
          title="No AI Studios match your filter"
          description={`We couldn't find any studios matching "${searchQuery}". Try searching for other keywords or select 'All Studios'.`}
          actionLabel="Clear Filters"
          onAction={() => {
            setSelectedPillar('All');
            setSearchQuery('');
            setSelectedStatus('all');
          }}
        />
      )}
    </div>
  );
}

export default function StudiosCatalogPage() {
  return (
    <CustomerShell>
      <Suspense fallback={<div className="p-8 text-center text-xs text-[#667085]">Loading studios...</div>}>
        <StudiosCatalogContent />
      </Suspense>
    </CustomerShell>
  );
}
