import { useState } from "react";
import { useDroppable } from "@dnd-kit/core";
import { SortableContext, verticalListSortingStrategy, type SortingStrategy } from "@dnd-kit/sortable";
import AddIcon from "@mui/icons-material/Add";
import DeleteOutlinedIcon from "@mui/icons-material/DeleteOutlined";
import EditOutlinedIcon from "@mui/icons-material/EditOutlined";
import { Box, Button, Chip, IconButton, TextField, Tooltip, Typography } from "@mui/material";
import type { KanbanBoardProps, KanbanBoardTranslation, KanbanColumn, KanbanTask } from "./KanbanBoard.types";
import { KanbanBoardCard } from "./KanbanBoardCard";
import { kanbanBoardClasses } from "./kanbanBoardClasses";

type KanbanBoardColumnProps = {
  column: KanbanColumn;
  tasks: KanbanTask[];
  /** Total tasks in this column before any filter — used for WIP-limit checking. */
  totalCount: number;
  showPriority: boolean;
  showAssignee: boolean;
  showDueDate: boolean;
  showDueDateWarning: boolean;
  showSubtasks: boolean;
  chipVariant: "outlined" | "filled";
  renderCardContent: KanbanBoardProps["renderCardContent"];
  renderCardActions: KanbanBoardProps["renderCardActions"];
  enableDragAndDrop: boolean;
  enableReordering: boolean;
  /** The dragged card is over this column. */
  isDropTarget: boolean;
  showHeader: boolean;
  minWidth: number | string;
  maxWidth: number | string;
  t: Required<KanbanBoardTranslation>;
  enableBuiltinDialogs: boolean;
  enableColumnManagement: boolean;
  onCardClick: (task: KanbanTask) => void;
  onAddClick: (columnId: string) => void;
  onColumnRename: (columnId: string, newLabel: string) => void;
  onColumnDeleteRequest: (columnId: string) => void;
};

/** Without reordering, the other cards do not make room for the dragged one. */
const keepOrder: SortingStrategy = () => null;

export function KanbanBoardColumn({
  column,
  tasks,
  totalCount,
  showPriority,
  showAssignee,
  showDueDate,
  showDueDateWarning,
  showSubtasks,
  chipVariant,
  renderCardContent,
  renderCardActions,
  enableDragAndDrop,
  enableReordering,
  isDropTarget,
  showHeader,
  minWidth,
  maxWidth,
  t,
  enableBuiltinDialogs,
  enableColumnManagement,
  onCardClick,
  onAddClick,
  onColumnRename,
  onColumnDeleteRequest,
}: KanbanBoardColumnProps) {
  const { setNodeRef } = useDroppable({ id: column.id });

  const [isRenaming, setIsRenaming]   = useState(false);
  const [renameValue, setRenameValue] = useState(column.label);

  function commitRename() {
    const trimmed = renameValue.trim();
    if (trimmed && trimmed !== column.label) {
      onColumnRename(column.id, trimmed);
    } else {
      setRenameValue(column.label);
    }
    setIsRenaming(false);
  }

  function startRename() {
    setRenameValue(column.label);
    setIsRenaming(true);
  }

  const isOverLimit = column.wipLimit !== undefined && totalCount > column.wipLimit;
  const countLabel = column.wipLimit !== undefined
    ? `${tasks.length} / ${column.wipLimit}`
    : `${tasks.length}`;

  // Accent color: use column.color, fall back to MUI primary.
  const accentColor = column.color ?? "primary.main";

  return (
    <Box
      className={[kanbanBoardClasses.column, isDropTarget && kanbanBoardClasses.columnDropTarget].filter(Boolean).join(" ")}
      // Without a visible header the label must still name the column.
      {...(!showHeader && { role: "group", "aria-label": column.label })}
      sx={{
        display: "flex",
        flexDirection: "column",
        minWidth,
        maxWidth,
        flex: `1 1 ${typeof minWidth === "number" ? `${minWidth}px` : minWidth}`,
        bgcolor: "background.paper",
        borderRadius: 2,
        overflow: "hidden",
        border: "1px solid",
        borderColor: "divider",
      }}
    >
      {/* Column header */}
      {showHeader && (
        <Box
          className={kanbanBoardClasses.columnHeader}
          sx={{
            px: 2,
            py: 1.25,
            display: "flex",
            alignItems: "center",
            gap: 1,
            borderBottom: "1px solid",
            borderColor: "divider",
            borderTop: `3px solid ${column.color ?? "transparent"}`,
            bgcolor: (theme) => theme.palette.mode === "dark" ? "grey.800" : "grey.300",
          }}
        >
          {isRenaming ? (
            <TextField
              autoFocus
              size="small"
              value={renameValue}
              onChange={(e) => setRenameValue((e.target as HTMLInputElement).value)}
              onBlur={commitRename}
              onKeyDown={(e) => {
                if (e.key === "Enter") { e.preventDefault(); commitRename(); }
                if (e.key === "Escape") { setRenameValue(column.label); setIsRenaming(false); }
              }}
              sx={{ flex: 1, "& .MuiInputBase-input": { fontWeight: 700, fontSize: "0.875rem", py: 0.5 } }}
              slotProps={{ htmlInput: { "aria-label": t.columnRenameTooltip } }}
            />
          ) : (
            <Typography
              className={kanbanBoardClasses.columnTitle}
              variant="subtitle2"
              sx={{ flex: 1, fontWeight: 700 }}
            >
              {column.label}
            </Typography>
          )}
          <Chip
            className={kanbanBoardClasses.columnCount}
            label={countLabel}
            size="small"
            color={isOverLimit ? "error" : "default"}
            sx={{
              height: 20,
              fontSize: "0.7rem",
              ...(!isOverLimit && column.color && {
                bgcolor: column.color,
                color: "#fff",
              }),
            }}
            aria-label={`${t.columnCountLabel.replace("{count}", String(tasks.length))}${column.wipLimit ? ` of ${column.wipLimit} limit` : ""}${tasks.length !== totalCount ? ` (${totalCount} total)` : ""}`}
          />
          {enableColumnManagement && !isRenaming && (
            <Box
              className={kanbanBoardClasses.columnActions}
              sx={{ display: "flex", gap: 0.25 }}
            >
              <Tooltip title={t.columnRenameTooltip}>
                <IconButton size="small" onClick={startRename} sx={{ p: 0.25 }}>
                  <EditOutlinedIcon sx={{ fontSize: 18 }} />
                </IconButton>
              </Tooltip>
              <Tooltip title={t.columnDeleteTooltip}>
                <IconButton
                  size="small"
                  onClick={() => onColumnDeleteRequest(column.id)}
                  sx={{ p: 0.25, color: "error.main" }}
                >
                  <DeleteOutlinedIcon sx={{ fontSize: 18 }} />
                </IconButton>
              </Tooltip>
            </Box>
          )}
        </Box>
      )}

      {/* Card list — background slightly lighter than cards to create contrast */}
      <SortableContext items={tasks.map((t) => t.id)} strategy={enableReordering ? verticalListSortingStrategy : keepOrder}>
        <Box
          ref={setNodeRef}
          className={kanbanBoardClasses.columnBody}
          sx={{
            flex: 1,
            overflowY: "auto",
            scrollbarWidth: "none",
            "&::-webkit-scrollbar": { display: "none" },
            p: 1,
            minHeight: 80,
            bgcolor: (theme) => {
              if (isDropTarget) return theme.palette.action.selected;
              return theme.palette.mode === "dark" ? theme.palette.grey[900] : theme.palette.grey[100];
            },
            transition: "background-color 0.15s",
          }}
        >
          {tasks.length === 0 && (
            <Typography
              variant="caption"
              sx={{ display: "block", textAlign: "center", mt: 2, color: "text.disabled" }}
            >
              {t.noCardsLabel}
            </Typography>
          )}
          {tasks.map((task) => (
            <KanbanBoardCard
              key={task.id}
              task={task}
              showPriority={showPriority}
              showAssignee={showAssignee}
              showDueDate={showDueDate}
              showDueDateWarning={showDueDateWarning}
              showSubtasks={showSubtasks}
              enableBuiltinDialogs={enableBuiltinDialogs}
              chipVariant={chipVariant}
              renderCardContent={renderCardContent}
              renderCardActions={renderCardActions}
              enableDragAndDrop={enableDragAndDrop}
              t={t}
              onCardClick={onCardClick}
            />
          ))}
        </Box>
      </SortableContext>

      {/* Add card button — visually prominent via dashed border in column accent color */}
      {enableBuiltinDialogs && (
        <Box sx={{ p: 1, borderTop: "1px solid", borderColor: "divider" }}>
          <Button
            className={kanbanBoardClasses.addButton}
            startIcon={<AddIcon />}
            size="small"
            fullWidth
            onClick={() => onAddClick(column.id)}
            sx={{
              justifyContent: "flex-start",
              color: accentColor,
              border: "1px dashed",
              borderColor: accentColor,
              borderRadius: 1,
              py: 0.75,
              fontWeight: 600,
              letterSpacing: 0.5,
              "&:hover": {
                bgcolor: "action.hover",
                borderStyle: "dashed",
              },
            }}
          >
            {t.addCardLabel}
          </Button>
        </Box>
      )}
    </Box>
  );
}
