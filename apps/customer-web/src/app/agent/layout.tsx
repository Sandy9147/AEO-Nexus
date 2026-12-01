import * as React from 'react';
import { DeferredLegacyModuleView } from '../../components/common/deferred-legacy-module-view';

/**
 * Frontend-only safety boundary for preserved legacy /agent/* routes.
 * Intentionally omits mounting legacy child pages so zero backend API client calls,
 * stale-token hooks, or legacy form mutations can execute during Stage F3.
 */
export default function AgentLegacyLayout(props: { children: React.ReactNode }) {
  void props.children;
  return <DeferredLegacyModuleView family="agent" />;
}
