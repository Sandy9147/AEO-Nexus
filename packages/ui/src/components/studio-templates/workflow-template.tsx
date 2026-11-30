'use client';

import * as React from 'react';
import { StudioDefinition } from '../../studios/studio-registry';
import { StudioWorkspaceHeader } from '../studio-workspace-header';
import { Button } from '../button';
import {
  CheckCircle,
  Terminal,
  Sparkles,
} from 'lucide-react';

export interface WorkflowTemplateProps {
  studio: StudioDefinition;
}

export function WorkflowWorkspaceTemplate({ studio }: WorkflowTemplateProps) {
  const [activeTab, setActiveTab] = React.useState('Workflow Canvas');
  const [validationNote, setValidationNote] = React.useState<string | null>(null);

  const steps = [
    {
      id: 'step-1',
      title: 'Trigger: Incoming Webhook Event',
      type: 'Trigger Node',
      desc: 'Listens for verified payload on configured webhook endpoint.',
    },
    {
      id: 'step-2',
      title: 'AI Processing: Semantic Extraction',
      type: 'AI Node (Target: Foundation LLM)',
      desc: 'Parses incoming payload, extracts structured entity tags, and validates against schema.',
    },
    {
      id: 'step-3',
      title: 'Condition: Conditional Logic Gate',
      type: 'Router Node',
      desc: 'Evaluates priority threshold and branches execution path accordingly.',
    },
    {
      id: 'step-4',
      title: 'Action: Asynchronous Notification',
      type: 'Execution Action Node',
      desc: 'Dispatches notification to workspace channels via BullMQ asynchronous queue.',
    },
  ];

  const handleValidateGraph = () => {
    setValidationNote(
      `Node Graph Preview: Blueprint defines ${steps.length} sequential nodes. Automated graph compilation, cycle detection, and BullMQ worker execution connect in Wave 2.`
    );
  };

  return (
    <div className="flex flex-col h-[calc(100vh-4rem)] bg-nexus-bg">
      <StudioWorkspaceHeader
        studio={studio}
        activeTab={activeTab}
        onTabChange={setActiveTab}
        tabs={['Workflow Canvas', 'Step Parameters', 'Queue Telemetry']}
        onActionClick={(actionId) => {
          if (actionId === 'test-workflow') {
            handleValidateGraph();
          } else if (actionId === 'new-workflow') {
            setValidationNote(
              'Interactive workflow builder canvas connects in Wave 2. Current surface displays canonical blueprint architecture.'
            );
          }
        }}
      />

      {/* Notice Banner */}
      <div className="px-4 py-2 bg-[#EFF7F5] border-b border-[#DCEFE9] flex items-center justify-between text-xs text-[#087F75]">
        <div className="flex items-center gap-2">
          <Sparkles className="w-4 h-4 shrink-0" />
          <span>
            <strong>Workflow Template:</strong> Node sequencing and schema inspection. Asynchronous BullMQ execution connects in Wave 2.
          </span>
        </div>
        <span className="font-semibold text-[11px] px-2 py-0.5 rounded-full bg-white border border-[#DCEFE9]">
          Status: {studio.status.toUpperCase()}
        </span>
      </div>

      {validationNote && (
        <div className="mx-4 sm:mx-6 mt-4 p-3 bg-white border border-[#DCEFE9] rounded-xl text-xs text-[#087F75] flex items-center justify-between shadow-xs">
          <div className="flex items-center gap-2">
            <CheckCircle className="w-4 h-4 text-[#16865D] shrink-0" />
            <span>{validationNote}</span>
          </div>
          <button
            type="button"
            onClick={() => setValidationNote(null)}
            className="text-[11px] font-semibold hover:underline"
          >
            Dismiss
          </button>
        </div>
      )}

      {/* Main Workflow Canvas Layout */}
      <div className="flex-1 overflow-y-auto p-4 sm:p-6 max-w-4xl mx-auto w-full space-y-6">
        <div className="flex items-center justify-between border-b border-[#E6EBE9] pb-3">
          <div>
            <h3 className="font-bold text-sm text-[#17212B]">Sequence Node Blueprint</h3>
            <p className="text-xs text-[#667085]">Sequential execution nodes and conditional branching triggers.</p>
          </div>
          <Button
            size="sm"
            onClick={handleValidateGraph}
            className="bg-[#087F75] hover:bg-[#06635B] text-white text-xs"
          >
            <span>Validate Node Graph (Preview)</span>
          </Button>
        </div>

        {/* Step Nodes List */}
        <div className="space-y-4 relative">
          <div className="absolute left-6 top-8 bottom-8 w-0.5 bg-[#E6EBE9] -z-0" />

          {steps.map((step, idx) => (
            <div
              key={step.id}
              className="relative z-10 flex gap-4 p-4 bg-white border border-[#E6EBE9] rounded-2xl shadow-xs hover:border-[#087F75]/40 transition"
            >
              <div className="w-8 h-8 rounded-xl bg-[#EFF7F5] border border-[#DCEFE9] text-[#087F75] font-bold text-xs flex items-center justify-center shrink-0">
                {idx + 1}
              </div>
              <div className="flex-1 space-y-1">
                <div className="flex items-center justify-between">
                  <h4 className="font-bold text-xs text-[#17212B]">{step.title}</h4>
                  <span className="text-[10px] px-2 py-0.5 rounded-full bg-[#FAFBFA] border border-[#E6EBE9] text-[#667085]">
                    {step.type}
                  </span>
                </div>
                <p className="text-xs text-[#667085] leading-relaxed">{step.desc}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Queue Specification Card */}
        <div className="p-4 bg-white border border-[#E6EBE9] rounded-2xl shadow-xs space-y-2">
          <div className="flex items-center gap-2 text-xs font-bold text-[#17212B]">
            <Terminal className="w-4 h-4 text-[#087F75]" />
            <span>BullMQ Execution Pipeline Specification</span>
          </div>
          <p className="text-xs text-[#667085] leading-relaxed">
            In production execution, jobs run in sandboxed worker processes (`apps/worker`) with concurrency limits, exponential backoff retries, and dead-letter queue isolation.
          </p>
        </div>
      </div>
    </div>
  );
}
