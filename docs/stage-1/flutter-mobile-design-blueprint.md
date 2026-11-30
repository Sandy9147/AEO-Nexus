# AEO Nexus — Flutter Mobile Master Design Blueprint
**Document ID:** `STAGE-1-DOC-06`  
**Stage:** Stage 1 — Complete UI/UX Audit & Master Design Blueprint  
**Status:** Approved Architectural Specification  
**Date:** 2026-11-30  

---

## 1. Mobile Experience Philosophy & Ergonomics

The AEO Nexus mobile app (`apps/mobile`, built with Flutter 3.x) is designed as a **high-agility creation and monitoring companion** to the web platform. Rather than attempting to replicate complex multi-pane desktop IDEs, the mobile experience is optimized for thumb-driven one-handed ergonomics, quick voice/image prompts, real-time generation monitoring, and on-the-go business approvals.

### Core Mobile Principles:
1. **Thumb-Zone Navigation:** Primary interactive controls, creation triggers, and navigation tabs are positioned within the lower 50% of the screen.
2. **Instant Inspiration & Prompting:** 1-tap voice dictation, camera capture, and quick prompt chips allow instant creation anywhere.
3. **Smooth Micro-Interactions:** Haptic feedback on generation triggers, fluid spring transitions between tabs, and non-blocking background render notifications.
4. **Offline Resilience:** Local caching of recent documents, drafts, and project tasks via secure local storage.

---

## 2. Flutter Theme Alignment (Migrating from Blue to Approved Brand Palette)

The existing mobile theme in `apps/mobile/lib/src/theme/app_theme.dart` must be migrated from the obsolete blue palette (`0xFF3563F6`) to the official brand tokens:

```dart
class AeoNexusColors {
  // Brand Foundation
  static const Color primary = Color(0xFF087F75);         // Approved Primary Teal
  static const Color primaryHover = Color(0xFF066A63);    // Interactive Dark Teal
  static const Color background = Color(0xFFFAFBFA);      // Warm Base Canvas
  static const Color surface = Color(0xFFFFFFFF);         // Card & Container White
  static const Color secondaryMint = Color(0xFFDCEFE9);   // Tint / Accent Mint
  static const Color lightTeal = Color(0xFFEFF7F5);       // Sub-surface Active Highlight
  
  // Typography
  static const Color textPrimary = Color(0xFF17212B);     // High-contrast Headline
  static const Color textSecondary = Color(0xFF667085);   // Muted Supporting
  static const Color border = Color(0xFFE6EBE9);          // Structural Divider
  
  // Status Accents
  static const Color accentBlue = Color(0xFF3B82F6);      // Info Accent
  static const Color success = Color(0xFF16865D);         // Positive Growth / Health
  static const Color warning = Color(0xFFD99A32);         // Warning / Pending
  static const Color danger = Color(0xFFD9534F);          // Destructive / Error
}
```

---

## 3. Screen Architecture & Navigation Blueprint

### 3.1 5-Tab Persistent Bottom Navigation Bar
- **Tab 1: Home (`HomeScreen`):** Daily executive briefing, active project progress cards, credit balance, and recent generation carousels.
- **Tab 2: Studios (`StudiosScreen`):** Filterable grid of all 28 studios with search and category pills (Creation, Intelligence, Operations, Automation, Developer).
- **Tab 3: Quick Create Floating Action Button (Center):** Elevated Teal FAB that opens a spring-animated bottom sheet with 6 instant creation shortcuts (`New Chat`, `Generate Image`, `Record Audio`, `Create Task`, `Scan Document`, `Run Research`).
- **Tab 4: My Library (`LibraryScreen`):** Media viewer for all generated images, videos, audio files, and saved PDF documents.
- **Tab 5: Profile & Workspaces (`ProfileScreen`):** Workspace switcher, subscription tier, credit top-ups, biometric lock settings (Face ID / Fingerprint), and dark mode toggle.

---

## 4. Mobile Studio Experiences

### 4.1 Mobile AI Chat Experience
- Full-screen conversation thread with sticky bottom input bar.
- Voice-to-text button with live animated audio level indicator.
- Model switcher pill directly above virtual keyboard (`Gemini 1.5 Pro v`).
- Swipe right on any message to copy, fork, or share.

### 4.2 Mobile Image & Video Studio
- Top 60% vertical preview viewport; bottom 40% prompt input and quick style slider.
- Pinch-to-zoom on generated image lightbox.
- Double-tap to save directly to phone camera roll.

### 4.3 Mobile Document & Voice Studio
- Camera integration for instant receipt/contract scanning into AI Document Studio.
- High-fidelity voice note recording with background noise suppression.

---

## 5. Offline & Background Processing Strategy

- **Background Rendering:** Long video or deep research runs trigger system push notifications on completion (`"Your 4K video render is ready to view"`).
- **Offline Drafts:** Allows users to write prompts, create tasks, and outline projects while in airplane mode; automatically synchronizes via the mobile API client once connectivity resumes.
- **Biometric Security:** Local encryption key storage guarded by iOS Keychain and Android Keystore with biometric authentication prompt upon app unlock.
