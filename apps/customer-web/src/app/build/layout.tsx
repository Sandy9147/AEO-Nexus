import * as React from 'react';
import { DeferredLegacyModuleView } from '../../components/common/deferred-legacy-module-view';

/**
 * Frontend-only safety boundary for preserved legacy /build/* routes.
 * Intentionally omits mounting legacy child pages so zero backend fetch calls,
 * stale-token hooks, or legacy form mutations can execute during Stage F3.
 */
export default function BuildLegacyLayout(props: { children: React.ReactNode }) {
  void props.children;
  return <DeferredLegacyModuleView family="build" />;
}
