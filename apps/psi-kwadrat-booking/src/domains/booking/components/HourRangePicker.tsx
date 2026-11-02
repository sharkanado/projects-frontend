import { useEffect, useRef, useState } from "react";

export type HourRange = {
  startHour: number;
  endHour: number;
};

const HOURS = Array.from({ length: 18 }, (_, i) => i + 6); // 06:00 .. 23:00

type HourRangePickerProps = {
  value: HourRange | null;
  onChange: (range: HourRange | null) => void;
  /** Hours that cannot be picked (already booked or in the past). */
  disabledHours?: ReadonlySet<number>;
  /** Tailwind classes for the grid container. */
  className?: string;
};

const NO_DISABLED_HOURS: ReadonlySet<number> = new Set();

export function HourRangePicker({
  value,
  onChange,
  disabledHours = NO_DISABLED_HOURS,
  className = "grid grid-cols-4 gap-2 sm:grid-cols-6",
}: HourRangePickerProps) {
  const [dragAnchor, setDragAnchor] = useState<number | null>(null);
  const [dragHover, setDragHover] = useState<number | null>(null);
  const dragAnchorRef = useRef<number | null>(null);
  const dragHoverRef = useRef<number | null>(null);
  const valueRef = useRef(value);
  valueRef.current = value;
  const disabledRef = useRef(disabledHours);
  disabledRef.current = disabledHours;

  function rangeIsFree(from: number, to: number): boolean {
    for (let hour = Math.min(from, to); hour <= Math.max(from, to); hour++) {
      if (disabledRef.current.has(hour)) {
        return false;
      }
    }
    return true;
  }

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
    if (disabledRef.current.has(hour)) {
      return;
    }
    dragAnchorRef.current = hour;
    dragHoverRef.current = hour;
    setDragAnchor(hour);
    setDragHover(hour);
  }

  function continueDrag(hour: number) {
    const anchor = dragAnchorRef.current;
    // A range may not cross a taken hour; ignore hovers that would.
    if (anchor === null || !rangeIsFree(anchor, hour)) {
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
    <div className={`${className} select-none`}>
      {HOURS.map((hour) => {
        const disabled = disabledHours.has(hour);
        const selected = displayRange
          ? hour >= displayRange.startHour && hour <= displayRange.endHour
          : false;

        return (
          <button
            key={hour}
            type="button"
            disabled={disabled}
            aria-pressed={selected}
            onPointerDown={(event) => {
              event.preventDefault();
              startDrag(hour);
            }}
            onPointerEnter={() => continueDrag(hour)}
            className={`h-10 touch-none rounded-lg border text-[13px] font-semibold transition-colors ${
              disabled
                ? "cursor-not-allowed border-transparent bg-[#f3efee] text-[#b9b2b1] line-through"
                : selected
                  ? "border-cta bg-cta text-white shadow-sm"
                  : "border-[#e7dddb] bg-white text-[#514c56] hover:border-cta hover:text-cta"
            }`}
          >
            {String(hour).padStart(2, "0")}:00
          </button>
        );
      })}
    </div>
  );
}
