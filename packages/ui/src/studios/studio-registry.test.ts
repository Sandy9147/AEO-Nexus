/**
 * Automated Studio Registry Test Suite
 * Validates canonical 28-studio catalog integrity, Stage 1 taxonomy alignment,
 * unique slugs, valid routes, valid templates, valid statuses, and non-empty metadata.
 */

import {
  ALL_STUDIOS,
  STUDIO_PILLARS,
  StudioPillar,
  WorkspaceTemplateType,
  StudioStatus,
  getStudioBySlug,
  getStudiosByPillar,
} from './studio-registry';

const VALID_PILLARS: StudioPillar[] = [
  'Creation',
  'Intelligence & Research',
  'Operations & Business OS',
  'Agents & Automation',
  'Developer & Integration',
];

const VALID_TEMPLATES: WorkspaceTemplateType[] = [
  'conversational',
  'creative-generation',
  'editor',
  'builder',
  'research-intelligence',
  'campaign-marketing',
  'workflow',
  'business-management',
];

const VALID_STATUSES: StudioStatus[] = ['available', 'preview', 'planned'];

const EXPECTED_PILLAR_COUNTS: Record<StudioPillar, number> = {
  'Creation': 12,
  'Intelligence & Research': 4,
  'Operations & Business OS': 7,
  'Agents & Automation': 3,
  'Developer & Integration': 2,
};

function runStudioRegistryTests() {
  console.log('=== AEO Nexus Canonical Studio Registry Test Suite ===\n');
  let passCount = 0;
  let failCount = 0;

  function assert(condition: boolean, testName: string, detail?: string) {
    if (condition) {
      console.log(`[PASS] ${testName}`);
      passCount++;
    } else {
      console.error(`[FAIL] ${testName} - ${detail || 'Assertion failed'}`);
      failCount++;
    }
  }

  // Test 1: Total Studio Count
  assert(
    ALL_STUDIOS.length === 28,
    'Total studio count is exactly 28',
    `Expected 28 studios, found ${ALL_STUDIOS.length}`
  );

  // Test 2: Unique IDs
  const idSet = new Set<string>();
  const duplicateIds: string[] = [];
  for (const studio of ALL_STUDIOS) {
    if (idSet.has(studio.id)) {
      duplicateIds.push(studio.id);
    }
    idSet.add(studio.id);
  }
  assert(
    idSet.size === 28 && duplicateIds.length === 0,
    'All 28 studio IDs are unique',
    `Duplicate IDs: ${duplicateIds.join(', ')}`
  );

  // Test 3: Unique Slugs
  const slugSet = new Set<string>();
  const duplicateSlugs: string[] = [];
  for (const studio of ALL_STUDIOS) {
    if (slugSet.has(studio.slug)) {
      duplicateSlugs.push(studio.slug);
    }
    slugSet.add(studio.slug);
  }
  assert(
    slugSet.size === 28 && duplicateSlugs.length === 0,
    'All 28 studio slugs are unique',
    `Duplicate slugs: ${duplicateSlugs.join(', ')}`
  );

  // Test 4: Routes Match Slugs
  const mismatchedRoutes = ALL_STUDIOS.filter((s) => s.route !== `/studios/${s.slug}`);
  assert(
    mismatchedRoutes.length === 0,
    'Every route strictly matches /studios/:slug pattern',
    `Mismatched: ${mismatchedRoutes.map((s) => `${s.slug} -> ${s.route}`).join(', ')}`
  );

  // Test 5: Valid Template Types
  const invalidTemplates = ALL_STUDIOS.filter((s) => !VALID_TEMPLATES.includes(s.templateType));
  assert(
    invalidTemplates.length === 0,
    'All template types are one of the 8 ergonomic foundation archetypes',
    `Invalid templates: ${invalidTemplates.map((s) => `${s.slug}: ${s.templateType}`).join(', ')}`
  );

  // Test 6: Valid Pillar Assignments
  const invalidPillars = ALL_STUDIOS.filter((s) => !VALID_PILLARS.includes(s.pillar));
  assert(
    invalidPillars.length === 0,
    'All studios are assigned to one of the 5 canonical pillars',
    `Invalid pillars: ${invalidPillars.map((s) => `${s.slug}: ${s.pillar}`).join(', ')}`
  );

  // Test 7: Stage 1 Taxonomy Pillar Counts Reconciliation
  let pillarCountsAccurate = true;
  for (const pillar of VALID_PILLARS) {
    const actualCount = ALL_STUDIOS.filter((s) => s.pillar === pillar).length;
    const expected = EXPECTED_PILLAR_COUNTS[pillar];
    if (actualCount !== expected) {
      pillarCountsAccurate = false;
      console.error(`Pillar mismatch for ${pillar}: expected ${expected}, got ${actualCount}`);
    }
  }
  assert(
    pillarCountsAccurate,
    'Pillar counts strictly reconcile with Stage 1 (Creation: 12, Intelligence: 4, Operations: 7, Agents: 3, Dev: 2)',
    'Pillar counts do not match Stage 1 taxonomy'
  );

  // Test 8: Valid Status Values
  const invalidStatuses = ALL_STUDIOS.filter((s) => !VALID_STATUSES.includes(s.status));
  assert(
    invalidStatuses.length === 0,
    'All studios possess an intentional status (available, preview, planned)',
    `Invalid statuses: ${invalidStatuses.map((s) => `${s.slug}: ${s.status}`).join(', ')}`
  );

  // Test 8b: Exact Status Distribution Counts (0 available, 7 preview, 21 planned)
  const availableCount = ALL_STUDIOS.filter((s) => s.status === 'available').length;
  const previewCount = ALL_STUDIOS.filter((s) => s.status === 'preview').length;
  const plannedCount = ALL_STUDIOS.filter((s) => s.status === 'planned').length;
  assert(
    availableCount === 0 && previewCount === 7 && plannedCount === 21,
    'Exact status counts match: 0 Available, 7 Preview, 21 Planned',
    `Found available: ${availableCount}, preview: ${previewCount}, planned: ${plannedCount}`
  );

  // Test 8c: Explicit Verification of the Seven Preview Slugs
  const EXPECTED_PREVIEW_SLUGS = [
    'ai-chat',
    'ai-writing',
    'ai-research',
    'seo-aeo',
    'business-os',
    'productivity',
    'ai-agents',
  ];
  const actualPreviewSlugs = ALL_STUDIOS.filter((s) => s.status === 'preview').map((s) => s.slug).sort();
  const sortedExpectedPreviewSlugs = [...EXPECTED_PREVIEW_SLUGS].sort();
  const previewSlugsMatch =
    actualPreviewSlugs.length === sortedExpectedPreviewSlugs.length &&
    actualPreviewSlugs.every((slug, idx) => slug === sortedExpectedPreviewSlugs[idx]);
  assert(
    previewSlugsMatch,
    'The seven preview studios match canonical slugs (ai-chat, ai-writing, ai-research, seo-aeo, business-os, productivity, ai-agents)',
    `Expected ${sortedExpectedPreviewSlugs.join(', ')} but got ${actualPreviewSlugs.join(', ')}`
  );

  // Test 9: Complete Required Metadata
  const incompleteMetadata = ALL_STUDIOS.filter(
    (s) =>
      !s.name ||
      !s.tagline ||
      !s.description ||
      !s.iconName ||
      !s.defaultCreditsCost ||
      !Array.isArray(s.supportedEngines) ||
      s.supportedEngines.length === 0 ||
      !Array.isArray(s.keyFeatures) ||
      s.keyFeatures.length === 0 ||
      !Array.isArray(s.contextualActions) ||
      s.contextualActions.length === 0
  );
  assert(
    incompleteMetadata.length === 0,
    'All studios have complete, non-empty required metadata',
    `Incomplete: ${incompleteMetadata.map((s) => s.slug).join(', ')}`
  );

  // Test 10: getStudioBySlug Resolution
  const failedLookups = ALL_STUDIOS.filter((s) => !getStudioBySlug(s.slug) || getStudioBySlug(s.slug)?.id !== s.id);
  assert(
    failedLookups.length === 0,
    'getStudioBySlug resolves every studio cleanly by slug',
    `Failed lookups: ${failedLookups.map((s) => s.slug).join(', ')}`
  );

  // Test 11: getStudiosByPillar Filtering
  let pillarFilterValid = true;
  for (const pillar of STUDIO_PILLARS) {
    const list = getStudiosByPillar(pillar);
    if (list.length !== EXPECTED_PILLAR_COUNTS[pillar] || list.some((s) => s.pillar !== pillar)) {
      pillarFilterValid = false;
    }
  }
  assert(
    pillarFilterValid,
    'getStudiosByPillar accurately returns filtered studios for each pillar',
    'Pillar filtering failed'
  );

  console.log(`\nResults: ${passCount} Passed, ${failCount} Failed.`);
  if (failCount > 0) {
    process.exit(1);
  }
}

runStudioRegistryTests();
