import {
  DndContext,
  DragOverlay,
  KeyboardCode,
  KeyboardSensor,
  PointerSensor,
  closestCorners,
  useSensor,
  useSensors,
  type Announcements,
  type DragEndEvent,
  type DragOverEvent,
  type DragStartEvent,
  type UniqueIdentifier,
} from "@dnd-kit/core";
import { arrayMove, sortableKeyboardCoordinates } from "@dnd-kit/sortable";
import AddIcon from "@mui/icons-material/Add";
import SearchIcon from "@mui/icons-material/Search";
import { Box, Button, InputAdornment, TextField } from "@mui/material";
import { useEffect, useRef, useState } from "react";
import type { KanbanColumn, KanbanTask } from "./KanbanBoard.types";
import { DEFAULT_KANBAN_BOARD_TRANSLATION, type KanbanBoardProps } from "./KanbanBoard.types";
import { KanbanBoardCard } from "./KanbanBoardCard";
import type { KanbanDialogState } from "./KanbanBoardCardDialog";
import { KanbanBoardCardDialog } from "./KanbanBoardCardDialog";
import type { KanbanColumnDialogState } from "./KanbanBoardColumnDialog";
import { KanbanBoardColumnDialog } from "./KanbanBoardColumnDialog";
import { KanbanBoardColumn } from "./KanbanBoardColumn";
import { kanbanBoardClasses } from "./kanbanBoardClasses";

// Only Space picks a card up. Enter opens it (see KanbanBoardCard), but still drops a card that is being moved.
const KEYBOARD_CODES = {
  start: [KeyboardCode.Space],
  cancel: [KeyboardCode.Esc],
  end: [KeyboardCode.Space, KeyboardCode.Enter, KeyboardCode.Tab],
};

export function KanbanBoard({
  tasks,
  columns,
  onTasksChange,
  onCardClick,
  enableBuiltinDialogs    = true,
  enableColumnManagement  = false,
  onTaskCreated,
  onTaskUpdated,
  onTaskDeleted,
  onTaskMoved,
  onColumnsChange,
  onColumnAdd,
  onColumnUpdate,
  onColumnDelete,
  showPriority       = true,
  showAssignee       = true,
  showDueDate        = true,
  showDueDateWarning = true,
  showSubtasks       = true,
  chipVariant        = "outlined",
  showSearchField    = false,
  filterText         = "",
  renderCardContent,
  renderCardActions,
  enableDragAndDrop  = true,
  enableReordering   = true,
  showColumnHeaders  = true,
  columnMinWidth     = 240,
  columnMaxWidth     = 320,
  width         = "100%",
  height        = "100%",
  translation,
}: KanbanBoardProps) {
  const t = { ...DEFAULT_KANBAN_BOARD_TRANSLATION, ...translation };

  // Internal task list — kept in sync with prop, used for optimistic DnD updates.
  const [internalTasks, setInternalTasks] = useState<KanbanTask[]>(tasks);
  // While a card is being dragged, new tasks wait until it is dropped. Otherwise the card would jump
  // out from under the pointer.
  const isDraggingRef    = useRef(false);
  const missedUpdateRef  = useRef(false);
  useEffect(() => {
    if (isDraggingRef.current) missedUpdateRef.current = true;
    else setInternalTasks(tasks);
  }, [tasks]);

  /** Ends a drag. Returns the tasks that arrived meanwhile, or null if there were none. */
  function endDrag(): KanbanTask[] | null {
    const missed = missedUpdateRef.current;
    isDraggingRef.current   = false;
    missedUpdateRef.current = false;
    setActiveTask(null);
    return missed ? tasks : null;
  }

  // Internal column list — managed for add / rename / delete operations.
  const [internalColumns, setInternalColumns] = useState<KanbanColumn[]>(columns);
  useEffect(() => { setInternalColumns(columns); }, [columns]);

  const [activeTask, setActiveTask]             = useState<KanbanTask | null>(null);
  const [dialogState, setDialogState]           = useState<KanbanDialogState | null>(null);
  const [columnDialogState, setColumnDialogState] = useState<KanbanColumnDialogState | null>(null);
  const [internalFilter, setInternalFilter]     = useState("");

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 8 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates, keyboardCodes: KEYBOARD_CODES }),
  );

  // ── Drag handlers ────────────────────────────────────────────────────────────

  function handleDragStart({ active }: DragStartEvent) {
    isDraggingRef.current = true;
    setActiveTask(internalTasks.find((t) => t.id === active.id) ?? null);
  }

  function handleDragOver({ active, over }: DragOverEvent) {
    if (!over) return;

    const activeId = active.id as string;
    const overId   = over.id   as string;

    const activeTask = internalTasks.find((t) => t.id === activeId);
    if (!activeTask) return;

    // overId is either a column id or another task id
    const targetColumn = internalColumns.find((c) => c.id === overId);
    const overTask     = internalTasks.find((t) => t.id === overId);
    const targetColumnId = targetColumn?.id ?? overTask?.status;

    if (!targetColumnId || activeTask.status === targetColumnId) return;

    // Optimistically move card to new column (position = end of column)
    setInternalTasks((prev) =>
      prev.map((t) => t.id === activeId ? { ...t, status: targetColumnId } : t),
    );
  }

  function handleDragEnd({ active, over }: DragEndEvent) {
    // Capture the original column before clearing activeTask — it's the source
    // of truth for fromColumnId since handleDragOver may have already mutated status.
    const fromColumnId = activeTask?.status;
    const toColumnId   = internalTasks.find((t) => t.id === active.id)?.status;
    const newer        = endDrag();

    if (!over) {
      setInternalTasks(tasks); // revert
      return;
    }

    const activeId = active.id as string;
    const overId   = over.id   as string;

    // Tasks that arrived during the drag, with the dragged card in its new column.
    const current = newer
      ? newer.map((t) => t.id === activeId && toColumnId ? { ...t, status: toColumnId } : t)
      : internalTasks;
    const activeIndex = current.findIndex((t) => t.id === activeId);
    const overIndex   = current.findIndex((t) => t.id === overId);

    let finalTasks: KanbanTask[];
    if (enableReordering && activeIndex !== -1 && overIndex !== -1 && activeIndex !== overIndex) {
      finalTasks = arrayMove(current, activeIndex, overIndex);
    } else {
      finalTasks = [...current];
    }

    setInternalTasks(finalTasks);
    onTasksChange?.(finalTasks);

    // Fire only when the card crossed a column boundary (not for in-column reorder).
    if (fromColumnId) {
      // As it was when it was picked up: only then can a consumer notice that somebody else changed it.
      const movedTask = internalTasks.find((t) => t.id === activeId);
      const stillThere = finalTasks.some((t) => t.id === activeId);
      if (movedTask && stillThere && movedTask.status !== fromColumnId) {
        onTaskMoved?.(movedTask, fromColumnId, movedTask.status);
      }
    }
  }

  /** Escape: handleDragOver has already changed the status, so put the card back into its column. */
  function handleDragCancel() {
    const cancelled = activeTask;
    const newer = endDrag();
    if (newer) {
      setInternalTasks(newer);
      return;
    }
    if (!cancelled) return;
    setInternalTasks((prev) =>
      prev.map((t) => t.id === cancelled.id ? { ...t, status: cancelled.status } : t),
    );
  }

  // ── Screen reader messages ───────────────────────────────────────

  // The column named last. Only a new one is worth a message, otherwise "over" would drown out "picked up".
  const announcedColumnRef = useRef<string | undefined>(undefined);

  /** `overId`: a column or a card in it. */
  function announce(message: string, taskId: UniqueIdentifier, overId: UniqueIdentifier | undefined) {
    const columnId = internalTasks.find((t) => t.id === overId)?.status ?? overId;
    const column   = internalColumns.find((c) => c.id === columnId);
    const title    = internalTasks.find((t) => t.id === taskId)?.title ?? "";
    announcedColumnRef.current = column?.id;
    return message.replace("{title}", () => title).replace("{column}", () => column?.label ?? "");
  }

  const announcements: Announcements = {
    onDragStart: ({ active }) => announce(t.dragPickedUp, active.id, active.id),
    onDragOver:  ({ active, over }) => {
      const before = announcedColumnRef.current;
      if (!over) return undefined;
      const message = announce(t.dragMovedOver, active.id, over.id);
      return announcedColumnRef.current === before ? undefined : message;
    },
    onDragEnd:    ({ active, over }) => announce(t.dragDropped, active.id, over?.id ?? activeTask?.status),
    onDragCancel: ({ active }) => announce(t.dragCancelled, active.id, activeTask?.status),
  };

  // ── Dialog handlers ───────────────────────────────────────────────────────────

  function handleCardClick(task: KanbanTask) {
    if (enableBuiltinDialogs) {
      setDialogState({ mode: "edit", task });
    } else {
      onCardClick?.(task);
    }
  }

  function handleAddClick(columnId: string) {
    setDialogState({ mode: "add", columnId });
  }

  function handleDialogSave(task: KanbanTask) {
    const isNew = !internalTasks.find((t) => t.id === task.id);
    const updated = isNew
      ? [...internalTasks, task]
      : internalTasks.map((t) => t.id === task.id ? task : t);

    setInternalTasks(updated);
    onTasksChange?.(updated);
    if (isNew) onTaskCreated?.(task);
    else        onTaskUpdated?.(task);
    setDialogState(null);
  }

  function handleDialogDelete(taskId: string) {
    const updated = internalTasks.filter((t) => t.id !== taskId);
    setInternalTasks(updated);
    onTasksChange?.(updated);
    onTaskDeleted?.(taskId);
    setDialogState(null);
  }

  function handleRequestDelete(task: KanbanTask) {
    setDialogState({ mode: "delete", task });
  }

  // ── Filter ────────────────────────────────────────────────────────────────────

  // External filterText takes priority; internal field is used when showSearchField=true.
  const needle = (filterText || internalFilter).trim().toLowerCase();
  function matchesFilter(task: KanbanTask) {
    if (!needle) return true;
    return (
      task.title.toLowerCase().includes(needle) ||
      (task.assignee?.toLowerCase().includes(needle) ?? false)
    );
  }

  // ── Column management ─────────────────────────────────────────────────────────

  function handleColumnAdd(column: KanbanColumn) {
    const updated = [...internalColumns, column];
    setInternalColumns(updated);
    onColumnAdd?.(column);
    onColumnsChange?.(updated);
    setColumnDialogState(null);
  }

  function handleColumnRename(columnId: string, newLabel: string) {
    const updated = internalColumns.map((c) =>
      c.id === columnId ? { ...c, label: newLabel } : c,
    );
    setInternalColumns(updated);
    const changed = updated.find((c) => c.id === columnId);
    if (changed) onColumnUpdate?.(changed);
    onColumnsChange?.(updated);
  }

  function handleColumnDeleteRequest(columnId: string) {
    const column = internalColumns.find((c) => c.id === columnId);
    if (!column) return;
    const cardCount = internalTasks.filter((t) => t.status === columnId).length;
    setColumnDialogState({ mode: "delete", column, cardCount });
  }

  function handleColumnDelete(columnId: string) {
    const updatedColumns = internalColumns.filter((c) => c.id !== columnId);
    const updatedTasks   = internalTasks.filter((t) => t.status !== columnId);
    setInternalColumns(updatedColumns);
    setInternalTasks(updatedTasks);
    onColumnDelete?.(columnId);
    onColumnsChange?.(updatedColumns);
    onTasksChange?.(updatedTasks);
    setColumnDialogState(null);
  }

  // ── Render ────────────────────────────────────────────────────────────────────

  return (
    <Box
      className={kanbanBoardClasses.root}
      sx={{ width, height, display: "flex", flexDirection: "column", overflow: "hidden" }}
    >
      {showSearchField && (
        <Box
          className={kanbanBoardClasses.searchFieldWrapper}
          sx={{ px: 2, pt: 1.5, pb: 0.5 }}
        >
          <TextField
            className={kanbanBoardClasses.searchField}
            size="small"
            placeholder={t.searchFieldPlaceholder}
            value={internalFilter}
            onChange={(e) => setInternalFilter((e.target as HTMLInputElement).value)}
            slotProps={{
              input: {
                startAdornment: (
                  <InputAdornment position="start">
                    <SearchIcon fontSize="small" sx={{ color: "text.disabled" }} />
                  </InputAdornment>
                ),
              },
              htmlInput: { "aria-label": t.searchFieldPlaceholder },
            }}
            sx={{ width: 280 }}
          />
        </Box>
      )}

      <DndContext
        sensors={sensors}
        collisionDetection={closestCorners}
        accessibility={{ announcements, screenReaderInstructions: { draggable: t.dragInstructions } }}
        onDragStart={handleDragStart}
        onDragOver={handleDragOver}
        onDragEnd={handleDragEnd}
        onDragCancel={handleDragCancel}
      >
        <Box
          className={kanbanBoardClasses.columns}
          sx={{
            flex: 1,
            display: "flex",
            gap: 2,
            p: 2,
            overflowX: "auto",
            overflowY: "hidden",
            alignItems: "stretch",
          }}
        >
          {internalColumns.map((column) => {
            const allColumnTasks     = internalTasks.filter((t) => t.status === column.id);
            const visibleColumnTasks = allColumnTasks.filter(matchesFilter);
            return (
              <KanbanBoardColumn
                key={column.id}
                column={column}
                tasks={visibleColumnTasks}
                totalCount={allColumnTasks.length}
                showPriority={showPriority}
                showAssignee={showAssignee}
                showDueDate={showDueDate}
                showDueDateWarning={showDueDateWarning}
                showSubtasks={showSubtasks}
                chipVariant={chipVariant}
                renderCardContent={renderCardContent}
                renderCardActions={renderCardActions}
                enableDragAndDrop={enableDragAndDrop}
                enableReordering={enableReordering}
                isDropTarget={activeTask !== null && allColumnTasks.some((t) => t.id === activeTask.id)}
                showHeader={showColumnHeaders}
                minWidth={columnMinWidth}
                maxWidth={columnMaxWidth}
                t={t}
                enableBuiltinDialogs={enableBuiltinDialogs}
                enableColumnManagement={enableColumnManagement && enableBuiltinDialogs}
                onCardClick={handleCardClick}
                onAddClick={handleAddClick}
                onColumnRename={handleColumnRename}
                onColumnDeleteRequest={handleColumnDeleteRequest}
              />
            );
          })}
          {enableColumnManagement && enableBuiltinDialogs && (
            <Box sx={{ display: "flex", alignItems: "flex-start", pt: 0.5 }}>
              <Button
                className={kanbanBoardClasses.columnAddButton}
                startIcon={<AddIcon />}
                size="small"
                onClick={() => setColumnDialogState({ mode: "add" })}
                sx={{
                  minWidth: 140,
                  whiteSpace: "nowrap",
                  color: "text.secondary",
                  border: "1px dashed",
                  borderColor: "divider",
                  borderRadius: 2,
                  py: 1,
                  px: 2,
                  fontWeight: 600,
                  "&:hover": { bgcolor: "action.hover", borderColor: "text.secondary" },
                }}
              >
                {t.columnAddLabel}
              </Button>
            </Box>
          )}
        </Box>

        <DragOverlay>
          {activeTask && (
            <KanbanBoardCard
              task={activeTask}
              showPriority={showPriority}
              showAssignee={showAssignee}
              showDueDate={showDueDate}
              showDueDateWarning={showDueDateWarning}
              showSubtasks={showSubtasks}
              enableBuiltinDialogs={false}
              chipVariant={chipVariant}
              renderCardContent={renderCardContent}
              renderCardActions={renderCardActions}
              t={t}
              onCardClick={() => {}}
              isOverlay
            />
          )}
        </DragOverlay>
      </DndContext>

      {enableBuiltinDialogs && (
        <KanbanBoardCardDialog
          key={
            dialogState
              ? `${dialogState.mode}-${dialogState.mode === "add" ? dialogState.columnId : dialogState.task.id}`
              : "closed"
          }
          state={dialogState}
          columns={internalColumns}
          t={t}
          showSubtasks={showSubtasks}
          onSave={handleDialogSave}
          onDelete={handleDialogDelete}
          onRequestDelete={handleRequestDelete}
          onClose={() => setDialogState(null)}
        />
      )}

      {enableColumnManagement && enableBuiltinDialogs && (
        <KanbanBoardColumnDialog
          state={columnDialogState}
          t={t}
          onAdd={handleColumnAdd}
          onDelete={handleColumnDelete}
          onClose={() => setColumnDialogState(null)}
        />
      )}
    </Box>
  );
}
