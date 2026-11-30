'use client';

import React, { useState } from 'react';

/**
 * High-quality Photo Component with smooth hover zoom, light shimmer sweep,
 * and reliable SVG artistic fallback.
 */
function PhotoWithFallback({
  src,
  alt,
  fallback,
  className = '',
}: {
  src: string;
  alt: string;
  fallback: React.ReactNode;
  className?: string;
}) {
  const [error, setError] = useState(false);
  const [loaded, setLoaded] = useState(false);

  if (error) {
    return <>{fallback}</>;
  }

  return (
    <div className={`relative overflow-hidden w-full h-full select-none ${className}`}>
      {/* Blurred Skeleton while loading */}
      {!loaded && (
        <div className="absolute inset-0 bg-[#EFF7F5] animate-pulse flex items-center justify-center">
          <div className="w-4 h-4 rounded-full border-2 border-[#087F75] border-t-transparent animate-spin" />
        </div>
      )}
      <img
        src={src}
        alt={alt}
        loading="lazy"
        onLoad={() => setLoaded(true)}
        onError={() => setError(true)}
        className={`w-full h-full object-cover transition-all duration-700 ease-out group-hover:scale-110 ${
          loaded ? 'opacity-100' : 'opacity-0'
        }`}
      />
      {/* Glossy light sheen shimmer animation on hover */}
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/25 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-in-out pointer-events-none" />
      {/* Subtle brand teal tone overlay */}
      <div className="absolute inset-0 bg-[#087F75]/5 group-hover:bg-transparent transition-colors duration-300 pointer-events-none" />
    </div>
  );
}

/**
 * Friendly Vector & Photo Hybrid for Hero Banner:
 * Matches Sarah in the approved reference screenshot:
 * Warm, friendly professional smiling at her laptop with a green coffee mug,
 * lush monstera greenery, and smooth floating animation.
 */
export function HeroWelcomeIllustration({ className = '' }: { className?: string }) {
  return (
    <div className={`relative flex items-center justify-center select-none group ${className}`}>
      {/* Ambient Soft Radial Glow */}
      <div className="absolute -inset-4 bg-gradient-to-r from-[#EFF7F5]/80 via-[#DCEFE9]/40 to-transparent rounded-full blur-xl pointer-events-none group-hover:scale-105 transition-transform duration-700" />

      <div className="relative w-full max-w-[320px] aspect-[16/11] rounded-2xl overflow-hidden shadow-sm border border-[#E6EBE9]/80 bg-white">
        {/* Real photo illustration with warm friendly aesthetic */}
        <PhotoWithFallback
          src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=700&q=85"
          alt="Sarah smiling at laptop with coffee"
          className="rounded-2xl"
          fallback={
            <svg
              viewBox="0 0 320 220"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="w-full h-full object-cover"
            >
              <defs>
                <radialGradient id="bgGlowHero" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#EFF7F5" stopOpacity="0.9" />
                  <stop offset="100%" stopColor="#FAFBFA" stopOpacity="0" />
                </radialGradient>
                <linearGradient id="leafGradH1" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#16865D" />
                  <stop offset="100%" stopColor="#087F75" />
                </linearGradient>
                <linearGradient id="leafGradH2" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#4E9F88" />
                  <stop offset="100%" stopColor="#16865D" />
                </linearGradient>
                <linearGradient id="sweaterGradH" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#FAF7F2" />
                  <stop offset="100%" stopColor="#EDE6DB" />
                </linearGradient>
              </defs>
              <rect width="320" height="220" fill="url(#bgGlowHero)" />
              {/* Green Monstera Foliage */}
              <path d="M250 40 C275 25, 295 60, 285 85 C275 100, 250 90, 250 40 Z" fill="url(#leafGradH2)" opacity="0.85" />
              <path d="M265 55 C290 45, 300 80, 280 105 C260 120, 250 95, 265 55 Z" fill="url(#leafGradH1)" opacity="0.9" />
              <path d="M240 60 C255 40, 275 65, 260 90 C245 105, 235 85, 240 60 Z" fill="#DCEFE9" opacity="0.75" />
              {/* Woman character */}
              <ellipse cx="188" cy="80" rx="36" ry="42" fill="#3E2723" />
              <rect x="180" y="105" width="16" height="20" rx="3" fill="#FDD6BA" />
              <path d="M125 210 C130 145, 175 125, 205 125 C235 125, 265 150, 270 210 Z" fill="url(#sweaterGradH)" />
              <ellipse cx="188" cy="85" rx="24" ry="26" fill="#FDD6BA" />
              <path d="M165 72 C172 60, 202 58, 212 70 C202 65, 185 64, 175 70 Z" fill="#3E2723" />
              <circle cx="178" cy="85" r="2.2" fill="#17212B" />
              <circle cx="198" cy="85" r="2.2" fill="#17212B" />
              <path d="M182 96 Q188 103, 194 96" stroke="#C2410C" strokeWidth="2" strokeLinecap="round" />
              {/* Laptop */}
              <rect x="120" y="170" width="105" height="42" rx="4" fill="#64748B" />
              <rect x="124" y="174" width="97" height="34" rx="2" fill="#0F172A" />
              <rect x="110" y="210" width="125" height="5" rx="2" fill="#94A3B8" />
              {/* Green mug */}
              <rect x="236" y="180" width="22" height="26" rx="4" fill="#087F75" />
              <path d="M258 185 Q265 193, 258 201" stroke="#087F75" strokeWidth="2.5" fill="none" />
            </svg>
          }
        />

        {/* Floating Green Plant Accents on top */}
        <div className="absolute top-2 right-2 flex items-center gap-1 bg-white/90 backdrop-blur-md px-2.5 py-1 rounded-full text-[10px] font-semibold text-[#087F75] shadow-xs border border-[#E6EBE9]">
          <span className="w-1.5 h-1.5 rounded-full bg-[#16865D] animate-pulse" />
          <span>Active Today</span>
        </div>

        {/* Subtle Steam Rising from Coffee Animation */}
        <div className="absolute bottom-10 right-14 pointer-events-none">
          <div className="w-1 h-3 bg-white/60 rounded-full animate-steam" />
        </div>
      </div>
    </div>
  );
}

/**
 * Mountain Trail Illustration with Waving Flag:
 * Represents the growth journey with lush green rolling hills,
 * winding path, clouds, and a fluttering red summit flag.
 */
export function MountainTrailIllustration({ className = '' }: { className?: string }) {
  return (
    <div className={`relative w-full overflow-hidden select-none group ${className}`}>
      <svg
        viewBox="0 0 340 140"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-auto transition-transform duration-700 group-hover:scale-[1.02]"
      >
        <defs>
          <linearGradient id="hillGrad1" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#4E9F88" />
            <stop offset="100%" stopColor="#087F75" />
          </linearGradient>
          <linearGradient id="hillGrad2" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#A7D7C5" />
            <stop offset="100%" stopColor="#4E9F88" />
          </linearGradient>
          <linearGradient id="hillGrad3" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#DCEFE9" />
            <stop offset="100%" stopColor="#A7D7C5" />
          </linearGradient>
          <linearGradient id="skyGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#EFF7F5" />
            <stop offset="100%" stopColor="#FFFFFF" />
          </linearGradient>
        </defs>

        {/* Sky Background */}
        <rect width="340" height="140" fill="url(#skyGrad)" />

        {/* Distant Soft Clouds */}
        <ellipse cx="60" cy="35" rx="30" ry="12" fill="#FFFFFF" opacity="0.8" />
        <ellipse cx="75" cy="30" rx="20" ry="10" fill="#FFFFFF" opacity="0.8" />
        <ellipse cx="280" cy="45" rx="26" ry="10" fill="#FFFFFF" opacity="0.75" />

        {/* Distant Mountain Ridge */}
        <path
          d="M0 120 Q80 75, 170 95 T340 85 L340 140 L0 140 Z"
          fill="url(#hillGrad3)"
          opacity="0.6"
        />

        {/* Midground Rolling Green Hill */}
        <path
          d="M0 135 Q110 85, 220 100 T340 105 L340 140 L0 140 Z"
          fill="url(#hillGrad2)"
          opacity="0.85"
        />

        {/* Foreground Peak with Flag Summit */}
        <path
          d="M50 140 Q150 140, 240 70 Q280 40, 340 80 L340 140 L50 140 Z"
          fill="url(#hillGrad1)"
        />

        {/* Winding Trail with Dash Animation */}
        <path
          d="M0 138 C80 132, 140 125, 190 110 C240 95, 275 75, 305 50"
          stroke="#FAF7F2"
          strokeWidth="6"
          strokeLinecap="round"
          fill="none"
          opacity="0.9"
        />
        <path
          d="M0 138 C80 132, 140 125, 190 110 C240 95, 275 75, 305 50"
          stroke="#DCEFE9"
          strokeWidth="2.5"
          strokeDasharray="4 4"
          strokeLinecap="round"
          fill="none"
        />

        {/* Flag Pole at Summit */}
        <line x1="305" y1="50" x2="305" y2="28" stroke="#17212B" strokeWidth="2.5" strokeLinecap="round" />

        {/* Red Summit Flag with Waving Animation */}
        <g className="animate-flag">
          <polygon points="305,28 326,35 305,42" fill="#E11D48" />
        </g>
      </svg>
    </div>
  );
}

/**
 * Team Growth Feature Banner Illustration / Photo:
 * Friendly collaborative team smiling together in front of green foliage,
 * matching the lower card in the approved screenshot.
 */
export function TeamGrowthIllustration({ className = '' }: { className?: string }) {
  return (
    <div className={`relative select-none group ${className}`}>
      <div className="relative w-64 sm:w-72 h-36 rounded-2xl overflow-hidden shadow-sm border border-[#E6EBE9] bg-[#EFF7F5]">
        <PhotoWithFallback
          src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=700&q=85"
          alt="Friendly collaborative team at laptop"
          className="rounded-2xl"
          fallback={
            <svg
              viewBox="0 0 300 160"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="w-full h-full object-cover"
            >
              <defs>
                <linearGradient id="teamBg" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#EFF7F5" />
                  <stop offset="100%" stopColor="#DCEFE9" />
                </linearGradient>
                <linearGradient id="teamTeal" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#087F75" />
                  <stop offset="100%" stopColor="#066A63" />
                </linearGradient>
              </defs>
              <rect width="300" height="160" fill="url(#teamBg)" />
              {/* Green Leaves */}
              <circle cx="40" cy="40" r="30" fill="#16865D" opacity="0.3" />
              <circle cx="260" cy="50" r="35" fill="#087F75" opacity="0.3" />
              {/* Person 1 (Left - Man with beard in teal shirt) */}
              <circle cx="85" cy="70" r="22" fill="#E0A96D" />
              <path d="M50 160 C50 115, 120 115, 120 160 Z" fill="url(#teamTeal)" />
              {/* Person 2 (Center - Woman with laptop) */}
              <circle cx="150" cy="65" r="22" fill="#FDD6BA" />
              <path d="M115 160 C115 110, 185 110, 185 160 Z" fill="#FFFFFF" />
              {/* Person 3 (Right - Woman in green blazer) */}
              <circle cx="215" cy="70" r="22" fill="#8D5524" />
              <path d="M180 160 C180 115, 250 115, 250 160 Z" fill="#087F75" />
              {/* Laptop in center */}
              <rect x="125" y="125" width="50" height="30" rx="3" fill="#64748B" />
              <rect x="130" y="130" width="40" height="20" rx="2" fill="#0F172A" />
            </svg>
          }
        />

        {/* Ambient Overlay Tag */}
        <div className="absolute bottom-2 left-2 bg-white/90 backdrop-blur-md px-2.5 py-0.5 rounded-full text-[10px] font-semibold text-[#17212B] shadow-xs border border-[#E6EBE9] flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-[#16865D]" />
          <span>Team Collaboration</span>
        </div>
      </div>
    </div>
  );
}

/**
 * Animated High-Resolution Project Photo Thumbnails:
 * Exact match for the 3 project thumbnails in the approved screenshot:
 * 1) strategy: Desk with lush indoor potted plant and laptop.
 * 2) website: Scenic blue mountain landscape.
 * 3) content: Wooden shelf with potted succulents and stationery.
 */
export function ProjectPhotoThumbnail({
  type,
  className = '',
}: {
  type: 'strategy' | 'website' | 'content';
  className?: string;
}) {
  const images = {
    strategy: {
      src: 'https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&w=300&q=80',
      alt: 'Desk with green potted plant and laptop',
      title: 'Strategy Workspace',
    },
    website: {
      src: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=300&q=80',
      alt: 'Majestic mountain ridge landscape',
      title: 'Website Redesign Landscape',
    },
    content: {
      src: 'https://images.unsplash.com/photo-1485955900006-10f4d324d411?auto=format&fit=crop&w=300&q=80',
      alt: 'Indoor succulents on wooden shelf',
      title: 'Content Hub Succulents',
    },
  };

  const current = images[type] || images.strategy;

  return (
    <div
      className={`relative w-16 h-12 sm:w-20 sm:h-14 rounded-xl overflow-hidden shadow-xs border border-[#E6EBE9] bg-[#FAFBFA] shrink-0 group ${className}`}
    >
      <PhotoWithFallback
        src={current.src}
        alt={current.alt}
        className="rounded-xl"
        fallback={
          <div className="w-full h-full bg-[#EFF7F5] flex items-center justify-center text-[#087F75] font-semibold text-xs">
            {type.toUpperCase()}
          </div>
        }
      />
    </div>
  );
}

/**
 * Friendly User Avatar (Sarah):
 * Real friendly female portrait matching the approved reference screenshot,
 * with active presence dot and gentle hover pulse.
 */
export function UserAvatar({
  size = 38,
  className = '',
}: {
  name?: string;
  size?: number;
  className?: string;
}) {
  return (
    <div className={`relative inline-flex items-center justify-center select-none ${className}`}>
      <div
        className="rounded-full overflow-hidden border-2 border-white shadow-xs ring-1 ring-[#087F75]/30 hover:ring-[#087F75] transition-all duration-200 cursor-pointer group"
        style={{ width: size, height: size }}
      >
        <PhotoWithFallback
          src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80"
          alt="Sarah"
          className="rounded-full"
          fallback={
            <div className="w-full h-full bg-[#087F75] text-white flex items-center justify-center text-xs font-bold">
              S
            </div>
          }
        />
      </div>
      {/* Green Active Dot */}
      <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-[#16865D] border-2 border-white rounded-full animate-pulse-subtle" />
    </div>
  );
}
