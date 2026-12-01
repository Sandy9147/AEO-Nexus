'use client';

import * as React from 'react';
import { StudioDefinition } from '../../studios/studio-registry';
import { StudioWorkspaceHeader } from '../studio-workspace-header';
import { Button } from '../button';
import {
  Plus,
  Sparkles,
  CheckCircle,
  X,
  Briefcase,
  DollarSign,
  Package,
  GraduationCap,
} from 'lucide-react';

export interface BusinessManagementTemplateProps {
  studio: StudioDefinition;
}

// Augment React HTMLAttributes to support the HTML5 standard `inert` attribute in TypeScript
declare module 'react' {
  interface HTMLAttributes<T> extends AriaAttributes, DOMAttributes<T> {
    inert?: '' | boolean;
  }
}

interface KanbanTask {
  id: string;
  title: string;
  category: string;
  status: string;
  details?: string;
  recordType?: 'task' | 'deal' | 'product' | 'course' | 'project';
}

type FormMode = 'task' | 'deal' | 'product' | 'course' | null;

/**
 * Parses and validates positive finite currency strings (e.g. "$24,000", "24000", "24000.50", "$399.00").
 * Accepts standard numeric amounts with optional '$' prefix, valid comma grouping, and up to 2 decimal places.
 * Explicitly rejects arbitrary text, suffixes (e.g. "/ yr"), zero, negative amounts, and malformed comma grouping.
 * Returns the parsed positive finite number, or null if invalid.
 */
function parsePositiveCurrency(val: string): number | null {
  const trimmed = val.trim();
  if (!trimmed) return null;

  // Strict regex matching: optional $, then either digits or valid comma grouping (1-3 digits followed by 3-digit groups), optional .XX
  const currencyRegex = /^\$?\s*(?:0|[1-9]\d{0,2}(?:,\d{3})*|\d+)(?:\.\d{1,2})?$/;
  if (!currencyRegex.test(trimmed)) return null;

  const sanitized = trimmed.replace(/[$,\s]/g, '');
  const parsed = Number(sanitized);
  if (!Number.isFinite(parsed) || isNaN(parsed) || parsed <= 0) {
    return null;
  }
  return parsed;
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
        { id: 't-1', title: '[Sample] Audit Multi-Tenant Isolation Policies', category: 'Sample Data', status: 'Backlog', recordType: 'task' },
        { id: 't-2', title: '[Sample] Review 28-Studio Registry Metadata', category: 'Sample Data', status: 'In Review', recordType: 'task' },
      ],
    },
    {
      id: 'col-2',
      title: 'Active Execution',
      tasks: [
        { id: 't-3', title: '[Sample] Implement Reusable Studio Templates', category: 'Sample Data', status: 'In Progress', recordType: 'task' },
      ],
    },
    {
      id: 'col-3',
      title: 'Completed & Verified',
      tasks: [
        { id: 't-4', title: '[Sample] Harmonize Approved Brand Palette Tokens', category: 'Sample Data', status: 'Done', recordType: 'task' },
      ],
    },
  ]);

  // Active form modal state
  const [formMode, setFormMode] = React.useState<FormMode>(null);

  // Synchronous submission lock (ref-based for instantaneous race guard)
  const isSubmittingRef = React.useRef(false);
  // Tracks whether the current open modal form instance has completed submission
  // to prevent duplicate submissions from stale form values before React unmounts/clears state
  const hasSubmittedCurrentFormRef = React.useRef(false);
  // Reactive submission state to disable UI submit buttons
  const [isSubmitting, setIsSubmitting] = React.useState(false);

  // Form Fields: Task (Defaults: title="", priority="Medium", category="Operations")
  const [taskTitle, setTaskTitle] = React.useState('');
  const [taskPriority, setTaskPriority] = React.useState('Medium');
  const [taskCategory, setTaskCategory] = React.useState('Operations');

  // Form Fields: Deal (Defaults: name="", value="", stage="Lead Qualified", contact="")
  const [dealName, setDealName] = React.useState('');
  const [dealValue, setDealValue] = React.useState('');
  const [dealStage, setDealStage] = React.useState('Lead Qualified');
  const [dealContact, setDealContact] = React.useState('');

  // Form Fields: Product (Defaults: title="", sku="", price="", category="Digital Goods")
  const [productTitle, setProductTitle] = React.useState('');
  const [productSku, setProductSku] = React.useState('');
  const [productPrice, setProductPrice] = React.useState('');
  const [productCategory, setProductCategory] = React.useState('Digital Goods');

  // Form Fields: Course (Defaults: title="", modules="4", targetAudience="Engineering")
  const [courseTitle, setCourseTitle] = React.useState('');
  const [courseModules, setCourseModules] = React.useState('4');
  const [courseTargetAudience, setCourseTargetAudience] = React.useState('Engineering');

  // Notice & Validation States
  const [validationError, setValidationError] = React.useState<string | null>(null);
  const [feedbackNote, setFeedbackNote] = React.useState<string | null>(null);

  // References for dialog DOM and focus restoration
  const dialogRef = React.useRef<HTMLDivElement>(null);
  const triggerElementRef = React.useRef<HTMLElement | null>(null);

  /**
   * Helper to get all currently keyboard-focusable, non-disabled, rendered elements within dialog.
   * Excludes:
   * - Disabled controls, including controls disabled through an ancestor <fieldset disabled>
   * - Elements with visibility: hidden or display: none (via computed styles and checkVisibility)
   * - Elements that are not actually rendered or cannot receive keyboard focus (tabIndex < 0)
   * - Elements hidden through relevant aria-hidden="true" or inert ancestors
   */
  const getDialogFocusableElements = (): HTMLElement[] => {
    if (!dialogRef.current) return [];

    const candidates = dialogRef.current.querySelectorAll<HTMLElement>(
      'button, [href], input, select, textarea, [tabindex]'
    );

    return Array.from(candidates).filter((el) => {
      // 1. Exclude controls that cannot receive keyboard focus (e.g. tabindex="-1")
      if (el.tabIndex < 0) return false;

      // 2. Exclude directly disabled controls
      const formControl = el as HTMLInputElement | HTMLButtonElement | HTMLSelectElement | HTMLTextAreaElement;
      if (formControl.disabled || el.hasAttribute('disabled')) return false;

      // 3. Exclude controls disabled through any ancestor <fieldset disabled>
      // Per HTML spec, a candidate only qualifies for a disabled fieldset's exception if it is
      // inside that fieldset's first direct-child <legend>, and must satisfy this for EVERY
      // disabled fieldset ancestor.
      let ancestor: HTMLElement | null = el.parentElement;
      while (ancestor) {
        if (
          ancestor.tagName === 'FIELDSET' &&
          ((ancestor as HTMLFieldSetElement).disabled || ancestor.hasAttribute('disabled'))
        ) {
          const firstLegend = Array.from(ancestor.children).find(
            (child) => child.tagName === 'LEGEND'
          );
          if (!firstLegend || !firstLegend.contains(el)) {
            return false;
          }
        }
        ancestor = ancestor.parentElement;
      }

      // 4. Exclude elements hidden through aria-hidden="true" or inert ancestors
      if (el.closest('[aria-hidden="true"]') || el.closest('[inert]')) {
        return false;
      }

      // 5. Browser-supported visibility and display checks (do not rely exclusively on dimensions)
      if (typeof window !== 'undefined') {
        // Modern browser standard checkVisibility API (checks CSS display, visibility, content-visibility)
        if (
          typeof (el as HTMLElement & { checkVisibility?: (options?: { checkOpacity?: boolean; checkVisibilityCSS?: boolean }) => boolean })
            .checkVisibility === 'function'
        ) {
          if (!el.checkVisibility({ checkOpacity: false, checkVisibilityCSS: true })) {
            return false;
          }
        }

        // Computed style checks for display and visibility
        if (typeof window.getComputedStyle === 'function') {
          try {
            const style = window.getComputedStyle(el);
            if (style.display === 'none' || style.visibility === 'hidden') {
              return false;
            }
          } catch {
            // Graceful fallback if computed style fails in synthetic DOM environments
          }
        }
      }

      // 6. Layout rendering check: element must have non-zero geometry unless checkVisibility confirmed visibility
      const hasGeometry = el.offsetWidth > 0 || el.offsetHeight > 0 || el.getClientRects().length > 0;
      if (!hasGeometry) {
        if (
          typeof (el as HTMLElement & { checkVisibility?: (options?: { checkOpacity?: boolean; checkVisibilityCSS?: boolean }) => boolean })
            .checkVisibility !== 'function'
        ) {
          if (el.offsetParent === null && (typeof window === 'undefined' || !window.getComputedStyle || window.getComputedStyle(el).position !== 'fixed')) {
            return false;
          }
        }
      }

      return true;
    });
  };

  /**
   * Synchronously opens a form modal and records the exact triggering element for later focus restoration.
   */
  const openFormModal = (mode: FormMode) => {
    // Capture triggering element synchronously before modal opens
    if (typeof document !== 'undefined' && document.activeElement instanceof HTMLElement) {
      triggerElementRef.current = document.activeElement;
    }
    hasSubmittedCurrentFormRef.current = false;
    setValidationError(null);
    setFeedbackNote(null);
    setFormMode(mode);
  };

  /**
   * Internal helper that resets every field across all forms to its documented initial default
   * and closes the dialog. Does not clear feedbackNote so post-submission feedback stays visible.
   */
  const resetFormStateInternal = () => {
    setFormMode(null);
    setValidationError(null);

    // Reset Task fields
    setTaskTitle('');
    setTaskPriority('Medium');
    setTaskCategory('Operations');

    // Reset Deal fields
    setDealName('');
    setDealValue('');
    setDealStage('Lead Qualified');
    setDealContact('');

    // Reset Product fields
    setProductTitle('');
    setProductSku('');
    setProductPrice('');
    setProductCategory('Digital Goods');

    // Reset Course fields
    setCourseTitle('');
    setCourseModules('4');
    setCourseTargetAudience('Engineering');
  };

  /**
   * User-triggered cancellation/reset handler.
   * Guards against interrupting an active submission; submission locking is managed in handlers.
   */
  const resetFormState = () => {
    // If an active submission is in progress, cancel/reset cannot accidentally interrupt it
    if (isSubmittingRef.current) return;
    resetFormStateInternal();
  };

  // Focus management effect: initial focus on modal open, restoration on modal close
  React.useEffect(() => {
    if (formMode !== null) {
      // Focus appropriate control inside dialog when it opens
      requestAnimationFrame(() => {
        const focusable = getDialogFocusableElements();
        if (focusable.length > 0) {
          // Focus the first text input or first interactive control
          const primaryInput = focusable.find((el) => el.tagName === 'INPUT');
          if (primaryInput) {
            primaryInput.focus();
          } else {
            focusable[0].focus();
          }
        }
      });
    } else if (formMode === null && triggerElementRef.current) {
      // Focus restoration to trigger element after dialog is unmounted
      const el = triggerElementRef.current;
      triggerElementRef.current = null;
      requestAnimationFrame(() => {
        if (el && typeof el.focus === 'function' && document.body.contains(el)) {
          el.focus();
        }
      });
    }
  }, [formMode]);

  // Robust focus trapping: Tab/Shift+Tab, Escape, and outside focus redirection
  React.useEffect(() => {
    if (formMode === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        resetFormState();
        return;
      }

      // Trap Tab key inside the modal dialog
      if (e.key === 'Tab') {
        const focusableElements = getDialogFocusableElements();
        if (focusableElements.length === 0) return;

        const firstElement = focusableElements[0];
        const lastElement = focusableElements[focusableElements.length - 1];

        if (e.shiftKey) {
          if (document.activeElement === firstElement || !dialogRef.current?.contains(document.activeElement)) {
            e.preventDefault();
            lastElement.focus();
          }
        } else {
          if (document.activeElement === lastElement || !dialogRef.current?.contains(document.activeElement)) {
            e.preventDefault();
            firstElement.focus();
          }
        }
      }
    };

    // Redirect focus back into dialog if focus escapes outside while modal is open
    const handleFocusIn = (e: FocusEvent) => {
      if (dialogRef.current && !dialogRef.current.contains(e.target as Node)) {
        e.preventDefault();
        const focusable = getDialogFocusableElements();
        if (focusable.length > 0) {
          focusable[0].focus();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    document.addEventListener('focusin', handleFocusIn);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('focusin', handleFocusIn);
    };
  }, [formMode]);

  const handleCreateTask = (e?: React.FormEvent) => {
    if (e) e.preventDefault();

    // Synchronous submission lock and completed-form duplicate guard
    if (isSubmittingRef.current || hasSubmittedCurrentFormRef.current) return;

    if (!taskTitle.trim()) {
      setValidationError('Please enter a valid task title.');
      return;
    }

    isSubmittingRef.current = true;
    setIsSubmitting(true);
    setFeedbackNote(null);

    let submitted = false;
    try {
      const newTask: KanbanTask = {
        id: `task-${Date.now()}`,
        title: taskTitle.trim(),
        category: `[Local Preview] Task \u2022 ${taskPriority}`,
        status: 'Backlog',
        details: `Priority: ${taskPriority} | Domain: ${taskCategory}`,
        recordType: 'task',
      };

      setColumns((prev) => [
        {
          ...prev[0],
          tasks: [newTask, ...prev[0].tasks],
        },
        ...prev.slice(1),
      ]);

      setFeedbackNote(`Created local preview task: "${newTask.title}". Stored in local component state.`);
      hasSubmittedCurrentFormRef.current = true;
      submitted = true;
    } finally {
      // Deliberately release submission lock
      isSubmittingRef.current = false;
      setIsSubmitting(false);
    }

    if (submitted) {
      resetFormStateInternal();
    }
  };

  const handleCreateDeal = (e?: React.FormEvent) => {
    if (e) e.preventDefault();

    // Synchronous submission lock and completed-form duplicate guard
    if (isSubmittingRef.current || hasSubmittedCurrentFormRef.current) return;

    if (!dealName.trim()) {
      setValidationError('Please enter an account or deal name.');
      return;
    }

    const parsedVal = parsePositiveCurrency(dealValue);
    if (parsedVal === null) {
      setValidationError('Please enter a valid positive estimated deal value (e.g. $24,000, 24000, or 24000.50). Suffixes like "/ yr", zero, negative values, and arbitrary text are not permitted.');
      return;
    }

    isSubmittingRef.current = true;
    setIsSubmitting(true);
    setFeedbackNote(null);

    let submitted = false;
    try {
      // Preserve user's original input string for honest display
      const displayValue = dealValue.trim();

      const newDeal: KanbanTask = {
        id: `deal-${Date.now()}`,
        title: `${dealName.trim()} (${displayValue})`,
        category: `[Local Preview] Deal \u2022 ${dealStage}`,
        status: 'Planning',
        details: `Stage: ${dealStage} | Contact: ${dealContact.trim() || 'Unassigned'}`,
        recordType: 'deal',
      };

      setColumns((prev) => [
        {
          ...prev[0],
          tasks: [newDeal, ...prev[0].tasks],
        },
        ...prev.slice(1),
      ]);

      setFeedbackNote(`Created local preview CRM deal: "${dealName.trim()}". Stored in local component state.`);
      hasSubmittedCurrentFormRef.current = true;
      submitted = true;
    } finally {
      // Deliberately release submission lock
      isSubmittingRef.current = false;
      setIsSubmitting(false);
    }

    if (submitted) {
      resetFormStateInternal();
    }
  };

  const handleCreateProduct = (e?: React.FormEvent) => {
    if (e) e.preventDefault();

    // Synchronous submission lock and completed-form duplicate guard
    if (isSubmittingRef.current || hasSubmittedCurrentFormRef.current) return;

    if (!productTitle.trim()) {
      setValidationError('Please enter a product title.');
      return;
    }

    const parsedPrice = parsePositiveCurrency(productPrice);
    if (parsedPrice === null) {
      setValidationError('Please enter a valid positive retail price (e.g. $399.00, 399, or 49.99). Suffixes, zero, negative amounts, and arbitrary text are rejected.');
      return;
    }

    isSubmittingRef.current = true;
    setIsSubmitting(true);
    setFeedbackNote(null);

    let submitted = false;
    try {
      const displayPrice = productPrice.trim();

      const newProduct: KanbanTask = {
        id: `prod-${Date.now()}`,
        title: `${productTitle.trim()} [SKU: ${productSku.trim() || 'AUTO-GEN'}]`,
        category: `[Local Preview] SKU \u2022 ${displayPrice}`,
        status: 'Planning',
        details: `Category: ${productCategory} | Price: ${displayPrice}`,
        recordType: 'product',
      };

      setColumns((prev) => [
        {
          ...prev[0],
          tasks: [newProduct, ...prev[0].tasks],
        },
        ...prev.slice(1),
      ]);

      setFeedbackNote(`Created local preview product SKU: "${productTitle.trim()}". Stored in local component state.`);
      hasSubmittedCurrentFormRef.current = true;
      submitted = true;
    } finally {
      // Deliberately release submission lock
      isSubmittingRef.current = false;
      setIsSubmitting(false);
    }

    if (submitted) {
      resetFormStateInternal();
    }
  };

  const handleCreateCourse = (e?: React.FormEvent) => {
    if (e) e.preventDefault();

    // Synchronous submission lock and completed-form duplicate guard
    if (isSubmittingRef.current || hasSubmittedCurrentFormRef.current) return;

    if (!courseTitle.trim()) {
      setValidationError('Please enter a course or syllabus title.');
      return;
    }

    isSubmittingRef.current = true;
    setIsSubmitting(true);
    setFeedbackNote(null);

    let submitted = false;
    try {
      const newCourse: KanbanTask = {
        id: `course-${Date.now()}`,
        title: courseTitle.trim(),
        category: `[Local Preview] LMS \u2022 ${courseModules} Modules`,
        status: 'Planning',
        details: `Audience: ${courseTargetAudience} | Modules: ${courseModules}`,
        recordType: 'course',
      };

      setColumns((prev) => [
        {
          ...prev[0],
          tasks: [newCourse, ...prev[0].tasks],
        },
        ...prev.slice(1),
      ]);

      setFeedbackNote(`Created local preview LMS curriculum: "${courseTitle.trim()}". Stored in local component state.`);
      hasSubmittedCurrentFormRef.current = true;
      submitted = true;
    } finally {
      // Deliberately release submission lock
      isSubmittingRef.current = false;
      setIsSubmitting(false);
    }

    if (submitted) {
      resetFormStateInternal();
    }
  };

  const handleActionClick = (actionId: string) => {
    // Clear any stale validation error and stale feedback note before dispatching
    setValidationError(null);
    setFeedbackNote(null);

    if (actionId === 'new-task') {
      openFormModal('task');
    } else if (actionId === 'add-lead' || actionId === 'new-deal') {
      openFormModal('deal');
    } else if (actionId === 'new-product') {
      openFormModal('product');
    } else if (actionId === 'import-catalog') {
      setFeedbackNote('Catalog CSV/ERP bulk import is a planned capability for Wave 4. File uploads are not implemented in Stage 2B.');
    } else if (actionId === 'enrich-skus') {
      setFeedbackNote('AI SKU batch attribute enrichment connects in Wave 4. No SKU enrichment was executed.');
    } else if (actionId === 'create-course' || actionId === 'new-course') {
      openFormModal('course');
    } else if (actionId === 'new-project') {
      setFeedbackNote('Project creation operates within the dedicated Projects section (/projects). No project was created here.');
    } else if (actionId === 'manage-roles') {
      setFeedbackNote('Workspace member permission management is located in Organization Settings (/settings). No navigation occurred.');
    } else if (actionId === 'export-pipeline') {
      setFeedbackNote('Pipeline CSV export is a planned telemetry action. No file was generated or downloaded.');
    } else if (actionId === 'export-scorm') {
      setFeedbackNote('SCORM package compilation connects in Wave 4. No SCORM package was exported.');
    } else {
      // Unmapped or unknown action: do not open an unrelated form
      setFeedbackNote(`Action "${actionId}" is not currently mapped to an interactive local preview.`);
    }
  };

  return (
    <div className="relative min-h-[calc(100vh-4rem)] bg-nexus-bg">
      {/* ========================================================================= */}
      {/* BACKGROUND CONTENT WRAPPER: All non-dialog elements live inside here.    */}
      {/* While a dialog is open, this entire wrapper is marked native inert &      */}
      {/* aria-hidden="true", rendering all background controls completely non-     */}
      {/* focusable and non-clickable.                                              */}
      {/* ========================================================================= */}
      <div
        className="flex flex-col h-[calc(100vh-4rem)]"
        inert={formMode !== null ? true : undefined}
        aria-hidden={formMode !== null ? true : undefined}
      >
        <StudioWorkspaceHeader
          studio={studio}
          activeTab={activeTab}
          onTabChange={setActiveTab}
          tabs={['Kanban Board', 'Data Grid Ledger', 'Strategy Roadmap']}
          onActionClick={handleActionClick}
        />

        {/* Notice Banner */}
        <div className="px-4 py-2 bg-[#EFF7F5] border-b border-[#DCEFE9] flex items-center justify-between text-xs text-[#087F75]">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 shrink-0" />
            <span>
              <strong>Business Management Template:</strong> High-density operational Kanban layout. Records are stored in local component state for UI evaluation and are <em>not persisted to PostgreSQL or synchronized with a backend</em>.
            </span>
          </div>
          <span className="font-semibold text-[11px] px-2 py-0.5 rounded-full bg-white border border-[#DCEFE9]">
            Status: {studio.status.toUpperCase()}
          </span>
        </div>

        {/* Feedback Banner */}
        {feedbackNote && (
          <div
            role="status"
            aria-live="polite"
            className="mx-4 sm:mx-6 mt-4 p-3 bg-white border border-[#DCEFE9] rounded-xl text-xs text-[#087F75] flex items-center justify-between shadow-xs"
          >
            <div className="flex items-center gap-2">
              <CheckCircle className="w-4 h-4 text-[#16865D] shrink-0" />
              <span>{feedbackNote}</span>
            </div>
            <button
              type="button"
              onClick={() => setFeedbackNote(null)}
              className="text-[11px] font-semibold hover:underline"
              aria-label="Dismiss feedback notification"
            >
              Dismiss
            </button>
          </div>
        )}

        {/* Main Board View */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-6">
          {/* Top Board Action Bar */}
          <div className="flex items-center justify-between gap-4">
            <div>
              <h3 className="font-bold text-sm text-[#17212B]">Operational Deliverables Board</h3>
              <p className="text-xs text-[#667085]">
                Track tasks, pipeline deals, merchandise SKUs, and training modules across your workspace.
              </p>
            </div>
            <div className="flex items-center gap-2">
              <Button
                size="sm"
                onClick={() => {
                  openFormModal('task');
                }}
                className="bg-[#087F75] hover:bg-[#06635B] text-white text-xs flex items-center gap-1.5 focus:ring-2 focus:ring-[#087F75] focus:outline-none"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add Record</span>
              </Button>
            </div>
          </div>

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
                      <div className="flex items-start justify-between gap-2">
                        <p className="text-xs font-semibold text-[#17212B] leading-tight">{task.title}</p>
                        {task.recordType === 'deal' && <DollarSign className="w-3.5 h-3.5 text-[#087F75] shrink-0" />}
                        {task.recordType === 'product' && <Package className="w-3.5 h-3.5 text-[#3B82F6] shrink-0" />}
                        {task.recordType === 'course' && <GraduationCap className="w-3.5 h-3.5 text-[#16865D] shrink-0" />}
                        {(!task.recordType || task.recordType === 'task') && <Briefcase className="w-3.5 h-3.5 text-[#667085] shrink-0" />}
                      </div>

                      {task.details && (
                        <p className="text-[11px] text-[#667085] line-clamp-1">{task.details}</p>
                      )}

                      <div className="flex items-center justify-between text-[10px] text-[#667085] pt-1 border-t border-[#FAFBFA]">
                        <span className="px-1.5 py-0.5 rounded bg-[#FAFBFA] border border-[#E6EBE9] font-medium">
                          {task.category}
                        </span>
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

      {/* ========================================================================= */}
      {/* MODAL DIALOG PORTAL: Rendered OUTSIDE the background content wrapper.    */}
      {/* Because it is a sibling to the inert wrapper, dialog controls retain full */}
      {/* keyboard focus, pointer events, and screen reader visibility.             */}
      {/* ========================================================================= */}
      {formMode !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-xs"
          onClick={(e) => {
            // Click on backdrop outside dialog closes modal
            if (e.target === e.currentTarget) {
              resetFormState();
            }
          }}
        >
          {/* ========================================================================= */}
          {/* 1. NEW TASK FORM */}
          {/* ========================================================================= */}
          {formMode === 'task' && (
            <div
              ref={dialogRef}
              role="dialog"
              aria-modal="true"
              aria-labelledby="task-form-title"
              className="relative z-50 w-full max-w-xl bg-white border border-[#087F75]/30 rounded-2xl shadow-xl p-5 space-y-4 animate-in fade-in-0 zoom-in-95 duration-150"
            >
              <div className="flex items-center justify-between pb-2 border-b border-[#E6EBE9]">
                <div className="flex items-center gap-2 text-[#087F75]">
                  <Briefcase className="w-4 h-4" />
                  <h4 id="task-form-title" className="font-bold text-xs uppercase tracking-wider text-[#17212B]">
                    Create Operational Task (Local Preview)
                  </h4>
                </div>
                <button
                  type="button"
                  onClick={resetFormState}
                  className="text-[#667085] hover:text-[#17212B] focus:ring-2 focus:ring-[#087F75] rounded p-1"
                  aria-label="Close Task Form"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {validationError && (
                <p
                  id="task-form-error"
                  role="alert"
                  className="text-xs text-red-600 bg-red-50 border border-red-200 px-3 py-1.5 rounded-lg"
                >
                  {validationError}
                </p>
              )}

              <form onSubmit={handleCreateTask} className="space-y-3">
                <div>
                  <label htmlFor="task-title-input" className="block text-[11px] font-semibold text-[#17212B] mb-1">
                    Task Title <span className="text-red-500">*</span>
                  </label>
                  <input
                    id="task-title-input"
                    type="text"
                    value={taskTitle}
                    onChange={(e) => {
                      setTaskTitle(e.target.value);
                      if (validationError) setValidationError(null);
                    }}
                    aria-describedby={validationError ? 'task-form-error' : undefined}
                    aria-required="true"
                    placeholder="e.g. Audit workspace security boundaries..."
                    className="w-full text-xs px-3 py-2 bg-[#FAFBFA] border border-[#E6EBE9] rounded-xl text-[#17212B] focus:outline-none focus:ring-2 focus:ring-[#087F75]"
                    autoFocus
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label htmlFor="task-priority-select" className="block text-[11px] font-semibold text-[#17212B] mb-1">
                      Priority Level
                    </label>
                    <select
                      id="task-priority-select"
                      value={taskPriority}
                      onChange={(e) => setTaskPriority(e.target.value)}
                      className="w-full text-xs px-3 py-2 bg-[#FAFBFA] border border-[#E6EBE9] rounded-xl text-[#17212B] focus:outline-none focus:ring-2 focus:ring-[#087F75]"
                    >
                      <option value="Low">Low Priority</option>
                      <option value="Medium">Medium Priority</option>
                      <option value="High">High Priority</option>
                      <option value="Urgent">Urgent / Blocker</option>
                    </select>
                  </div>
                  <div>
                    <label htmlFor="task-category-select" className="block text-[11px] font-semibold text-[#17212B] mb-1">
                      Operational Domain
                    </label>
                    <select
                      id="task-category-select"
                      value={taskCategory}
                      onChange={(e) => setTaskCategory(e.target.value)}
                      className="w-full text-xs px-3 py-2 bg-[#FAFBFA] border border-[#E6EBE9] rounded-xl text-[#17212B] focus:outline-none focus:ring-2 focus:ring-[#087F75]"
                    >
                      <option value="Operations">Operations</option>
                      <option value="Governance">Governance</option>
                      <option value="Engineering">Engineering</option>
                      <option value="Product">Product Strategy</option>
                    </select>
                  </div>
                </div>

                <div className="flex items-center justify-end gap-2 pt-3 border-t border-[#FAFBFA]">
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    onClick={resetFormState}
                    className="text-xs h-8 px-3 border-[#E6EBE9] focus:ring-2 focus:ring-[#087F75]"
                  >
                    Cancel
                  </Button>
                  <Button
                    type="submit"
                    size="sm"
                    disabled={isSubmitting}
                    className="bg-[#087F75] hover:bg-[#06635B] text-white text-xs h-8 px-4 focus:ring-2 focus:ring-[#087F75] disabled:opacity-50"
                  >
                    {isSubmitting ? 'Creating...' : 'Create Task'}
                  </Button>
                </div>
              </form>
            </div>
          )}

          {/* ========================================================================= */}
          {/* 2. NEW DEAL FORM */}
          {/* ========================================================================= */}
          {formMode === 'deal' && (
            <div
              ref={dialogRef}
              role="dialog"
              aria-modal="true"
              aria-labelledby="deal-form-title"
              className="relative z-50 w-full max-w-xl bg-white border border-[#087F75]/30 rounded-2xl shadow-xl p-5 space-y-4 animate-in fade-in-0 zoom-in-95 duration-150"
            >
              <div className="flex items-center justify-between pb-2 border-b border-[#E6EBE9]">
                <div className="flex items-center gap-2 text-[#087F75]">
                  <DollarSign className="w-4 h-4" />
                  <h4 id="deal-form-title" className="font-bold text-xs uppercase tracking-wider text-[#17212B]">
                    Add Pipeline Deal (Local Preview)
                  </h4>
                </div>
                <button
                  type="button"
                  onClick={resetFormState}
                  className="text-[#667085] hover:text-[#17212B] focus:ring-2 focus:ring-[#087F75] rounded p-1"
                  aria-label="Close Deal Form"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {validationError && (
                <p
                  id="deal-form-error"
                  role="alert"
                  className="text-xs text-red-600 bg-red-50 border border-red-200 px-3 py-1.5 rounded-lg"
                >
                  {validationError}
                </p>
              )}

              <form onSubmit={handleCreateDeal} className="space-y-3">
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label htmlFor="deal-name-input" className="block text-[11px] font-semibold text-[#17212B] mb-1">
                      Account / Deal Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      id="deal-name-input"
                      type="text"
                      value={dealName}
                      onChange={(e) => {
                        setDealName(e.target.value);
                        if (validationError) setValidationError(null);
                      }}
                      aria-describedby={validationError ? 'deal-form-error' : undefined}
                      aria-required="true"
                      placeholder="e.g. Acme Corp Enterprise License"
                      className="w-full text-xs px-3 py-2 bg-[#FAFBFA] border border-[#E6EBE9] rounded-xl text-[#17212B] focus:outline-none focus:ring-2 focus:ring-[#087F75]"
                      autoFocus
                    />
                  </div>
                  <div>
                    <label htmlFor="deal-value-input" className="block text-[11px] font-semibold text-[#17212B] mb-1">
                      Estimated Deal Value <span className="text-red-500">*</span>
                    </label>
                    <input
                      id="deal-value-input"
                      type="text"
                      value={dealValue}
                      onChange={(e) => {
                        setDealValue(e.target.value);
                        if (validationError) setValidationError(null);
                      }}
                      aria-describedby={validationError ? 'deal-form-error' : undefined}
                      aria-required="true"
                      placeholder="e.g. $24,000 or 15000"
                      className="w-full text-xs px-3 py-2 bg-[#FAFBFA] border border-[#E6EBE9] rounded-xl text-[#17212B] focus:outline-none focus:ring-2 focus:ring-[#087F75]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label htmlFor="deal-stage-select" className="block text-[11px] font-semibold text-[#17212B] mb-1">
                      Pipeline Stage
                    </label>
                    <select
                      id="deal-stage-select"
                      value={dealStage}
                      onChange={(e) => setDealStage(e.target.value)}
                      className="w-full text-xs px-3 py-2 bg-[#FAFBFA] border border-[#E6EBE9] rounded-xl text-[#17212B] focus:outline-none focus:ring-2 focus:ring-[#087F75]"
                    >
                      <option value="Lead Qualified">Lead Qualified</option>
                      <option value="Discovery">Discovery & Qualification</option>
                      <option value="Demo Scheduled">Product Demo</option>
                      <option value="Proposal Sent">Proposal / SLA Review</option>
                      <option value="Negotiation">Final Negotiation</option>
                    </select>
                  </div>
                  <div>
                    <label htmlFor="deal-contact-input" className="block text-[11px] font-semibold text-[#17212B] mb-1">
                      Lead Contact Email
                    </label>
                    <input
                      id="deal-contact-input"
                      type="email"
                      value={dealContact}
                      onChange={(e) => setDealContact(e.target.value)}
                      placeholder="e.g. buyer@acmecorp.com"
                      className="w-full text-xs px-3 py-2 bg-[#FAFBFA] border border-[#E6EBE9] rounded-xl text-[#17212B] focus:outline-none focus:ring-2 focus:ring-[#087F75]"
                    />
                  </div>
                </div>

                <div className="flex items-center justify-end gap-2 pt-3 border-t border-[#FAFBFA]">
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    onClick={resetFormState}
                    className="text-xs h-8 px-3 border-[#E6EBE9] focus:ring-2 focus:ring-[#087F75]"
                  >
                    Cancel
                  </Button>
                  <Button
                    type="submit"
                    size="sm"
                    disabled={isSubmitting}
                    className="bg-[#087F75] hover:bg-[#06635B] text-white text-xs h-8 px-4 focus:ring-2 focus:ring-[#087F75] disabled:opacity-50"
                  >
                    {isSubmitting ? 'Saving...' : 'Save Deal'}
                  </Button>
                </div>
              </form>
            </div>
          )}

          {/* ========================================================================= */}
          {/* 3. NEW PRODUCT FORM */}
          {/* ========================================================================= */}
          {formMode === 'product' && (
            <div
              ref={dialogRef}
              role="dialog"
              aria-modal="true"
              aria-labelledby="product-form-title"
              className="relative z-50 w-full max-w-xl bg-white border border-[#087F75]/30 rounded-2xl shadow-xl p-5 space-y-4 animate-in fade-in-0 zoom-in-95 duration-150"
            >
              <div className="flex items-center justify-between pb-2 border-b border-[#E6EBE9]">
                <div className="flex items-center gap-2 text-[#087F75]">
                  <Package className="w-4 h-4" />
                  <h4 id="product-form-title" className="font-bold text-xs uppercase tracking-wider text-[#17212B]">
                    Add Catalog SKU (Local Preview)
                  </h4>
                </div>
                <button
                  type="button"
                  onClick={resetFormState}
                  className="text-[#667085] hover:text-[#17212B] focus:ring-2 focus:ring-[#087F75] rounded p-1"
                  aria-label="Close Product Form"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {validationError && (
                <p
                  id="product-form-error"
                  role="alert"
                  className="text-xs text-red-600 bg-red-50 border border-red-200 px-3 py-1.5 rounded-lg"
                >
                  {validationError}
                </p>
              )}

              <form onSubmit={handleCreateProduct} className="space-y-3">
                <div>
                  <label htmlFor="product-title-input" className="block text-[11px] font-semibold text-[#17212B] mb-1">
                    Product Title <span className="text-red-500">*</span>
                  </label>
                  <input
                    id="product-title-input"
                    type="text"
                    value={productTitle}
                    onChange={(e) => {
                      setProductTitle(e.target.value);
                      if (validationError) setValidationError(null);
                    }}
                    aria-describedby={validationError ? 'product-form-error' : undefined}
                    aria-required="true"
                    placeholder="e.g. Ergonomic Standing Desk Pro"
                    className="w-full text-xs px-3 py-2 bg-[#FAFBFA] border border-[#E6EBE9] rounded-xl text-[#17212B] focus:outline-none focus:ring-2 focus:ring-[#087F75]"
                    autoFocus
                  />
                </div>

                <div className="grid grid-cols-3 gap-3">
                  <div>
                    <label htmlFor="product-sku-input" className="block text-[11px] font-semibold text-[#17212B] mb-1">
                      SKU Identifier
                    </label>
                    <input
                      id="product-sku-input"
                      type="text"
                      value={productSku}
                      onChange={(e) => setProductSku(e.target.value)}
                      placeholder="SKU-8921"
                      className="w-full text-xs px-3 py-2 bg-[#FAFBFA] border border-[#E6EBE9] rounded-xl text-[#17212B] focus:outline-none focus:ring-2 focus:ring-[#087F75]"
                    />
                  </div>
                  <div>
                    <label htmlFor="product-price-input" className="block text-[11px] font-semibold text-[#17212B] mb-1">
                      Retail Price <span className="text-red-500">*</span>
                    </label>
                    <input
                      id="product-price-input"
                      type="text"
                      value={productPrice}
                      onChange={(e) => {
                        setProductPrice(e.target.value);
                        if (validationError) setValidationError(null);
                      }}
                      aria-describedby={validationError ? 'product-form-error' : undefined}
                      aria-required="true"
                      placeholder="e.g. $399.00 or 49"
                      className="w-full text-xs px-3 py-2 bg-[#FAFBFA] border border-[#E6EBE9] rounded-xl text-[#17212B] focus:outline-none focus:ring-2 focus:ring-[#087F75]"
                    />
                  </div>
                  <div>
                    <label htmlFor="product-category-select" className="block text-[11px] font-semibold text-[#17212B] mb-1">
                      Catalog Category
                    </label>
                    <select
                      id="product-category-select"
                      value={productCategory}
                      onChange={(e) => setProductCategory(e.target.value)}
                      className="w-full text-xs px-3 py-2 bg-[#FAFBFA] border border-[#E6EBE9] rounded-xl text-[#17212B] focus:outline-none focus:ring-2 focus:ring-[#087F75]"
                    >
                      <option value="Hardware">Hardware</option>
                      <option value="Digital Goods">Digital Goods</option>
                      <option value="Subscriptions">Subscriptions</option>
                      <option value="Accessories">Accessories</option>
                    </select>
                  </div>
                </div>

                <div className="flex items-center justify-end gap-2 pt-3 border-t border-[#FAFBFA]">
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    onClick={resetFormState}
                    className="text-xs h-8 px-3 border-[#E6EBE9] focus:ring-2 focus:ring-[#087F75]"
                  >
                    Cancel
                  </Button>
                  <Button
                    type="submit"
                    size="sm"
                    disabled={isSubmitting}
                    className="bg-[#087F75] hover:bg-[#06635B] text-white text-xs h-8 px-4 focus:ring-2 focus:ring-[#087F75] disabled:opacity-50"
                  >
                    {isSubmitting ? 'Adding...' : 'Add SKU'}
                  </Button>
                </div>
              </form>
            </div>
          )}

          {/* ========================================================================= */}
          {/* 4. NEW COURSE FORM */}
          {/* ========================================================================= */}
          {formMode === 'course' && (
            <div
              ref={dialogRef}
              role="dialog"
              aria-modal="true"
              aria-labelledby="course-form-title"
              className="relative z-50 w-full max-w-xl bg-white border border-[#087F75]/30 rounded-2xl shadow-xl p-5 space-y-4 animate-in fade-in-0 zoom-in-95 duration-150"
            >
              <div className="flex items-center justify-between pb-2 border-b border-[#E6EBE9]">
                <div className="flex items-center gap-2 text-[#087F75]">
                  <GraduationCap className="w-4 h-4" />
                  <h4 id="course-form-title" className="font-bold text-xs uppercase tracking-wider text-[#17212B]">
                    Design LMS Curriculum (Local Preview)
                  </h4>
                </div>
                <button
                  type="button"
                  onClick={resetFormState}
                  className="text-[#667085] hover:text-[#17212B] focus:ring-2 focus:ring-[#087F75] rounded p-1"
                  aria-label="Close Course Form"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {validationError && (
                <p
                  id="course-form-error"
                  role="alert"
                  className="text-xs text-red-600 bg-red-50 border border-red-200 px-3 py-1.5 rounded-lg"
                >
                  {validationError}
                </p>
              )}

              <form onSubmit={handleCreateCourse} className="space-y-3">
                <div>
                  <label htmlFor="course-title-input" className="block text-[11px] font-semibold text-[#17212B] mb-1">
                    Course Title <span className="text-red-500">*</span>
                  </label>
                  <input
                    id="course-title-input"
                    type="text"
                    value={courseTitle}
                    onChange={(e) => {
                      setCourseTitle(e.target.value);
                      if (validationError) setValidationError(null);
                    }}
                    aria-describedby={validationError ? 'course-form-error' : undefined}
                    aria-required="true"
                    placeholder="e.g. SOC2 Type II Internal Compliance Certification"
                    className="w-full text-xs px-3 py-2 bg-[#FAFBFA] border border-[#E6EBE9] rounded-xl text-[#17212B] focus:outline-none focus:ring-2 focus:ring-[#087F75]"
                    autoFocus
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label htmlFor="course-modules-select" className="block text-[11px] font-semibold text-[#17212B] mb-1">
                      Planned Modules
                    </label>
                    <select
                      id="course-modules-select"
                      value={courseModules}
                      onChange={(e) => setCourseModules(e.target.value)}
                      className="w-full text-xs px-3 py-2 bg-[#FAFBFA] border border-[#E6EBE9] rounded-xl text-[#17212B] focus:outline-none focus:ring-2 focus:ring-[#087F75]"
                    >
                      <option value="2">2 Modules (Quickstart)</option>
                      <option value="4">4 Modules (Standard)</option>
                      <option value="8">8 Modules (Comprehensive)</option>
                      <option value="12">12 Modules (Masterclass)</option>
                    </select>
                  </div>
                  <div>
                    <label htmlFor="course-audience-select" className="block text-[11px] font-semibold text-[#17212B] mb-1">
                      Target Cohort
                    </label>
                    <select
                      id="course-audience-select"
                      value={courseTargetAudience}
                      onChange={(e) => setCourseTargetAudience(e.target.value)}
                      className="w-full text-xs px-3 py-2 bg-[#FAFBFA] border border-[#E6EBE9] rounded-xl text-[#17212B] focus:outline-none focus:ring-2 focus:ring-[#087F75]"
                    >
                      <option value="Engineering">Engineering Team</option>
                      <option value="Sales & GTM">Sales & Go-to-Market</option>
                      <option value="Leadership">Executive Leadership</option>
                      <option value="Organization-Wide">All Staff</option>
                    </select>
                  </div>
                </div>

                <div className="flex items-center justify-end gap-2 pt-3 border-t border-[#FAFBFA]">
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    onClick={resetFormState}
                    className="text-xs h-8 px-3 border-[#E6EBE9] focus:ring-2 focus:ring-[#087F75]"
                  >
                    Cancel
                  </Button>
                  <Button
                    type="submit"
                    size="sm"
                    disabled={isSubmitting}
                    className="bg-[#087F75] hover:bg-[#06635B] text-white text-xs h-8 px-4 focus:ring-2 focus:ring-[#087F75] disabled:opacity-50"
                  >
                    {isSubmitting ? 'Creating...' : 'Create Course'}
                  </Button>
                </div>
              </form>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
