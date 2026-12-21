import {useRef} from 'react';

interface GoogleWordmarkProps {
  onTriggerG: () => void;
  size?: 'lg' | 'sm';
}

const LETTERS = [
  {char: 'G', color: '#4285F4', isTrigger: true},
  {char: 'o', color: '#EA4335', isTrigger: false},
  {char: 'o', color: '#FBBC05', isTrigger: false},
  {char: 'g', color: '#4285F4', isTrigger: true},
  {char: 'l', color: '#34A853', isTrigger: false},
  {char: 'e', color: '#EA4335', isTrigger: false},
];

export function GoogleWordmark({onTriggerG, size = 'lg'}: GoogleWordmarkProps) {
  const lastTouchRef = useRef<number>(0);

  const handleTouchEnd = (e: React.TouchEvent<HTMLSpanElement>) => {
    const now = Date.now();
    if (lastTouchRef.current > 0 && now - lastTouchRef.current < 380) {
      e.preventDefault();
      lastTouchRef.current = 0;
      onTriggerG();
    } else {
      lastTouchRef.current = now;
    }
  };

  const handleDoubleClick = (e: React.MouseEvent<HTMLSpanElement>) => {
    e.preventDefault();
    e.stopPropagation();
    lastTouchRef.current = 0;
    onTriggerG();
  };

  return (
    <h1
      dir="ltr"
      aria-label="Google"
      className={`font-[var(--font-display)] font-semibold tracking-[-0.04em] select-none leading-none inline-flex items-baseline ${
        size === 'lg'
          ? 'text-[68px] sm:text-[90px] md:text-[96px]'
          : 'text-[26px]'
      }`}
    >
      {LETTERS.map((item, idx) => (
        <span
          key={idx}
          style={{color: item.color}}
          onDoubleClick={item.isTrigger ? handleDoubleClick : undefined}
          onTouchEnd={item.isTrigger ? handleTouchEnd : undefined}
          className="cursor-default inline-block"
        >
          {item.char}
        </span>
      ))}
    </h1>
  );
}
