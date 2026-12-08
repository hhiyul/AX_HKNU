import { useId } from "react";
import { scheduleColors, scheduleColor } from "./scheduleColors";
export default function TaskColorPicker({
  value,
  onChange,
}: {
  value?: string;
  onChange: (color: string) => void;
}) {
  const name = useId();
  return (
    <fieldset className="task-color-picker">
      <legend>일정 색상</legend>
      <div>
        {scheduleColors.map((color) => (
          <label key={color.id}>
            <input
              className="sr-only"
              type="radio"
              name={name}
              value={color.id}
              aria-label={`${color.name} 색상`}
              checked={scheduleColor(value).id === color.id}
              onChange={() => onChange(color.id)}
            />
            <span
              className="task-color-swatch"
              style={{
                background: color.background,
                borderColor: color.accent,
                color: color.accent,
              }}
              aria-hidden="true"
            >
              {scheduleColor(value).id === color.id && (
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path
                    d="m3 8 3 3 7-7"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              )}
            </span>
            <span>{color.name}</span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}
