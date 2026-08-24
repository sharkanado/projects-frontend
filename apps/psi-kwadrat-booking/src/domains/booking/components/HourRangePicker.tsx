import { useEffect, useRef, useState } from "react";

export type HourRange = {
  startHour: number;
  endHour: number;
};

const HOURS = Array.from({ length: 18 }, (_, i) => i + 6); // 06:00 .. 23:00

type HourRangePickerProps = {
  value: HourRange | null;
  onChange: (range: HourRange | null) => void;
};

export function HourRangePicker({ value, onChange }: HourRangePickerProps) {
  const [dragAnchor, setDragAnchor] = useState<number | null>(null);
  const [dragHover, setDragHover] = useState<number | null>(null);
  const dragAnchorRef = useRef<number | null>(null);
  const dragHoverRef = useRef<number | null>(null);
  const valueRef = useRef(value);
  valueRef.current = value;

  useEffect(() => {
    function finishDrag() {
      const anchor = dragAnchorRef.current;
      const hover = dragHoverRef.current;

      if (anchor !== null && hover !== null) {
        const startHour = Math.min(anchor, hover);
        const endHour = Math.max(anchor, hover);
        const current = valueRef.current;
        const isDeselectingSingleHour =
          startHour === endHour &&
          current?.startHour === startHour &&
          current?.endHour === endHour;

        onChange(isDeselectingSingleHour ? null : { startHour, endHour });
      }

      dragAnchorRef.current = null;
      dragHoverRef.current = null;
      setDragAnchor(null);
      setDragHover(null);
    }

    window.addEventListener("pointerup", finishDrag);
    return () => window.removeEventListener("pointerup", finishDrag);
  }, [onChange]);

  function startDrag(hour: number) {
    dragAnchorRef.current = hour;
    dragHoverRef.current = hour;
    setDragAnchor(hour);
    setDragHover(hour);
  }

  function continueDrag(hour: number) {
    if (dragAnchorRef.current === null) {
      return;
    }
    dragHoverRef.current = hour;
    setDragHover(hour);
  }

  const previewRange =
    dragAnchor !== null && dragHover !== null
      ? {
          startHour: Math.min(dragAnchor, dragHover),
          endHour: Math.max(dragAnchor, dragHover),
        }
      : null;
  const displayRange = previewRange ?? value;

  return (
    <div className="grid grid-cols-1 gap-1 select-none">
      {HOURS.map((hour) => {
        const selected = displayRange
          ? hour >= displayRange.startHour && hour <= displayRange.endHour
          : false;

        return (
          <button
            key={hour}
            type="button"
            onPointerDown={(event) => {
              event.preventDefault();
              startDrag(hour);
            }}
            onPointerEnter={() => continueDrag(hour)}
            className={`touch-none rounded-lg border px-2 py-1.5 text-xs font-medium ${
              selected
                ? "border-stone-900 bg-stone-900 text-white"
                : "border-stone-300 text-stone-700 hover:bg-stone-100"
            }`}
          >
            {String(hour).padStart(2, "0")}:00
          </button>
        );
      })}
    </div>
  );
}
