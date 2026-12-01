'use client';

import * as React from 'react';
import { WorkflowEditorClient } from '../../../components/workflows/workflow-editor-client';

export default function NewWorkflowPage() {
  return <WorkflowEditorClient mode="create" />;
}
