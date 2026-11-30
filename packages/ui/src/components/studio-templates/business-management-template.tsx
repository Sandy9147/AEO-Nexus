'use client';

import * as React from 'react';
import { StudioDefinition } from '../../studios/studio-registry';
import { StudioWorkspaceHeader } from '../studio-workspace-header';
import { Button } from '../button';
import {
  Plus,
  Sparkles,
} from 'lucide-react';

export interface BusinessManagementTemplateProps {
  studio: StudioDefinition;
}

interface KanbanTask {
  id: string;
  title: string;
  category: string;
  status: string;
}

export function BusinessManagementWorkspaceTemplate({
  studio,
}: BusinessManagementTemplateProps) {
  const [activeTab, setActiveTab] = React.useState('Kanban Board');
  const [columns, setColumns] = React.useState<{ id: string; title: string; tasks: KanbanTask[] }[]>([
    {
      id: 'col-1',
      title: 'Planning & Discovery',
      tasks: [
        { id: 't-1', title: '[Sample] Audit Multi-Tenant Isolation Policies', category: 'Sample Data', status: 'Backlog' },
        { id: 't-2', title: '[Sample] Review 28-Studio Registry Metadata', category: 'Sample Data', status: 'In Review' },
      ],
    },
    {
      id: 'col-2',
      title: 'Active Execution',
      tasks: [
        { id: 't-3', title: '[Sample] Implement Reusable Studio Templates', category: 'Sample Data', status: 'In Progress' },
      ],
    },
    {
      id: 'col-3',
      title: 'Completed & Verified',
      tasks: [
        { id: 't-4', title: '[Sample] Harmonize Approved Brand Palette Tokens', category: 'Sample Data', status: 'Done' },
      ],
    },
  ]);

  const [newTaskTitle, setNewTaskTitle] = React.useState('');
  const [isAddingTask, setIsAddingTask] = React.useState(false);

  const handleAddTask = () => {
    if (!newTaskTitle.trim()) return;
    const task: KanbanTask = {
      id: `task-${Date.now()}`,
      title: newTaskTitle.trim(),
      category: 'Local Session Task',
      status: 'Planning',
    };

    setColumns((prev) => [
      {
        ...prev[0],
        tasks: [task, ...prev[0].tasks],
      },
      ...prev.slice(1),
    ]);
    setNewTaskTitle('');
    setIsAddingTask(false);
  };

  return (
    <div className="flex flex-col h-[calc(100vh-4rem)] bg-nexus-bg">
      <StudioWorkspaceHeader
        studio={studio}
        activeTab={activeTab}
        onTabChange={setActiveTab}
        tabs={['Kanban Board', 'Data Grid Ledger', 'Strategy Roadmap']}
        onActionClick={(actionId) => {
          if (
            actionId === 'new-task' ||
            actionId === 'new-deal' ||
            actionId === 'new-product' ||
            actionId === 'new-course'
          ) {
            setIsAddingTask(true);
          }
        }}
      />

      {/* Notice Banner */}
      <div className="px-4 py-2 bg-[#EFF7F5] border-b border-[#DCEFE9] flex items-center justify-between text-xs text-[#087F75]">
        <div className="flex items-center gap-2">
          <Sparkles className="w-4 h-4 shrink-0" />
          <span>
            <strong>Business Management Template:</strong> High-density operational Kanban layout. Tasks are stored in local component state for UI evaluation and are <em>not persisted to a backend database</em>.
          </span>
        </div>
        <span className="font-semibold text-[11px] px-2 py-0.5 rounded-full bg-white border border-[#DCEFE9]">
          Status: {studio.status.toUpperCase()}
        </span>
      </div>

      {/* Main Board View */}
      <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-6">
        {/* Top Board Action Bar */}
        <div className="flex items-center justify-between gap-4">
          <div>
            <h3 className="font-bold text-sm text-[#17212B]">Operational Deliverables Board</h3>
            <p className="text-xs text-[#667085]">Track tasks, projects, and milestone progress across your active workspace.</p>
          </div>
          <Button
            size="sm"
            onClick={() => setIsAddingTask(true)}
            className="bg-[#087F75] hover:bg-[#06635B] text-white text-xs flex items-center gap-1.5"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add Item</span>
          </Button>
        </div>

        {/* Task Creation Input */}
        {isAddingTask && (
          <div className="p-3 bg-white border border-[#E6EBE9] rounded-2xl shadow-xs flex items-center gap-2 max-w-md">
            <input
              type="text"
              value={newTaskTitle}
              onChange={(e) => setNewTaskTitle(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') handleAddTask();
              }}
              placeholder="Enter task or project title..."
              className="flex-1 text-xs px-3 py-1.5 bg-[#FAFBFA] border border-[#E6EBE9] rounded-xl text-[#17212B] focus:outline-none focus:ring-1 focus:ring-[#087F75]"
              autoFocus
            />
            <Button
              size="sm"
              onClick={handleAddTask}
              className="bg-[#087F75] hover:bg-[#06635B] text-white text-xs h-7 px-3"
            >
              Add
            </Button>
            <Button
              size="sm"
              variant="outline"
              onClick={() => setIsAddingTask(false)}
              className="text-xs h-7 px-2.5 border-[#E6EBE9]"
            >
              Cancel
            </Button>
          </div>
        )}

        {/* Kanban Columns */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {columns.map((col) => (
            <div key={col.id} className="bg-[#FAFBFA] border border-[#E6EBE9] rounded-2xl p-4 flex flex-col space-y-3">
              <div className="flex items-center justify-between pb-2 border-b border-[#E6EBE9]">
                <span className="font-bold text-xs text-[#17212B]">{col.title}</span>
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-white border border-[#E6EBE9] text-[#667085] font-semibold">
                  {col.tasks.length}
                </span>
              </div>

              <div className="space-y-2.5 flex-1 overflow-y-auto">
                {col.tasks.map((task) => (
                  <div
                    key={task.id}
                    className="p-3 bg-white border border-[#E6EBE9] rounded-xl shadow-xs space-y-2 hover:border-[#087F75]/40 transition"
                  >
                    <p className="text-xs font-semibold text-[#17212B] leading-tight">{task.title}</p>
                    <div className="flex items-center justify-between text-[10px] text-[#667085] pt-1 border-t border-[#FAFBFA]">
                      <span className="px-1.5 py-0.5 rounded bg-[#FAFBFA] border border-[#E6EBE9]">{task.category}</span>
                      <span>{task.status}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
