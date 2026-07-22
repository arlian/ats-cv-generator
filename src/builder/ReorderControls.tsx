import { ChevronUp, ChevronDown, Trash2 } from 'lucide-react';

interface ReorderControlsProps {
  onMoveUp: () => void;
  onMoveDown: () => void;
  onRemove: () => void;
  canMoveUp: boolean;
  canMoveDown: boolean;
  removeLabel: string;
}

export default function ReorderControls({
  onMoveUp,
  onMoveDown,
  onRemove,
  canMoveUp,
  canMoveDown,
  removeLabel,
}: ReorderControlsProps) {
  return (
    <div className="entry-card-toolbar">
      <button
        type="button"
        className="icon-btn"
        onClick={onMoveUp}
        disabled={!canMoveUp}
        aria-label="Move up"
        title="Move up"
      >
        <ChevronUp size={15} />
      </button>
      <button
        type="button"
        className="icon-btn"
        onClick={onMoveDown}
        disabled={!canMoveDown}
        aria-label="Move down"
        title="Move down"
      >
        <ChevronDown size={15} />
      </button>
      <button
        type="button"
        className="icon-btn"
        onClick={onRemove}
        aria-label={removeLabel}
        title={removeLabel}
      >
        <Trash2 size={15} />
      </button>
    </div>
  );
}
