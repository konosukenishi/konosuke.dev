import { useState } from "react";
import { cn } from "@/lib/utils.ts";

const colors = [
  "#f26b83",
  "#f5a44b",
  "#38bfa7",
  "#42b6e8",
  "#8b7cf6",
  "#dc70c5",
];

export default function Avatar({
  src,
  className,
}: {
  src: string;
  className?: string;
}) {
  const [run, setRun] = useState(0);

  return (
    <button
      type="button"
      onClick={() => setRun((value) => value + 1)}
      className={cn(
        "group relative block size-64 shrink-0 cursor-[inherit] rounded-full border-0 bg-transparent p-0",
        "focus-visible:outline-ring focus-visible:outline-2 focus-visible:outline-offset-8",
        className,
      )}
    >
      <img
        key={`image-${run}`}
        src={src}
        alt="Avatar"
        draggable="false"
        className="block size-full rounded-full object-cover transition-transform duration-250 ease-[cubic-bezier(0.22,1,0.36,1)] select-none group-active:opacity-85 group-active:duration-100 motion-safe:group-active:scale-[0.985] motion-reduce:transition-none"
      />

      {run > 0 && (
        <svg
          key={run}
          viewBox="0 0 256 256"
          aria-hidden="true"
          focusable="false"
          className="motion-safe:animate-avatar-burst pointer-events-none absolute inset-0 size-full overflow-visible opacity-0"
        >
          {colors.map((color, index) => (
            <line
              key={color}
              x1="128"
              y1="-7"
              x2="128"
              y2="-13"
              stroke={color}
              strokeWidth="2"
              strokeLinecap="round"
              transform={`rotate(${index * 60 + 30} 128 128)`}
            />
          ))}
        </svg>
      )}
    </button>
  );
}
