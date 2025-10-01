import { useState } from "react";

export default function StarRating({ onSelect }) {
  const [hovered, setHovered] = useState(0);
  const [selected, setSelected] = useState(0);

  function click(i) {
    setSelected(i);
    onSelect(i);
  }

  return (
    <div className="flex items-center justify-center gap-2">
      {[1,2,3,4,5].map((i) => {
        const isFilled = hovered ? i <= hovered : i <= selected;
        return (
          <button
            key={i}
            type="button"
            className="p-2"
            onMouseEnter={() => setHovered(i)}
            onMouseLeave={() => setHovered(0)}
            onClick={() => click(i)}
            aria-label={`${i} star${i>1?"s":""}`}
          >
            <Star filled={isFilled} index={i}/>
          </button>
        );
      })}
    </div>
  );
}

function Star({ filled, index }) {
  const base = "h-10 w-10 transition-transform";
  const fill = filled ? "#fbbf24" : "none";
  const stroke = "#f59e0b";
  return (
    <svg viewBox="0 0 24 24" className={`${base} hover:scale-105`} role="img" aria-hidden="true">
      <path
        d="M12 17.27 18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"
        fill={fill}
        stroke={stroke}
        strokeWidth="1.2"
      />
      <title>{`${index} star`}</title>
    </svg>
  );
}
