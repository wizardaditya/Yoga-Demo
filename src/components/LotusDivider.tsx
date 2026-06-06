interface LotusDividerProps {
  className?: string;
}

const LotusSVG = () => (
  <svg width="24" height="24" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="16" cy="16" r="4" fill="currentColor" />
    {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => {
      const angle = (i * Math.PI * 2) / 8;
      const x2 = 16 + Math.cos(angle) * 12;
      const y2 = 16 + Math.sin(angle) * 12;
      return (
        <ellipse
          key={i}
          cx={x2}
          cy={y2}
          rx="3"
          ry="5"
          fill="currentColor"
          transform={`rotate(${(i * 360) / 8} 16 16)`}
          opacity="0.8"
        />
      );
    })}
  </svg>
);

export default function LotusDivider({ className = '' }: LotusDividerProps) {
  return (
    <div className={`flex items-center justify-center gap-4 my-8 ${className}`}>
      <div className="flex-1 h-px bg-border-default" />
      <div className="text-saffron flex-shrink-0">
        <LotusSVG />
      </div>
      <div className="flex-1 h-px bg-border-default" />
    </div>
  );
}
