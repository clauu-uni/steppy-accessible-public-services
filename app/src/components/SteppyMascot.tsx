import React from 'react';

export type MascotMood = 'friendly' | 'guiding' | 'alert' | 'celebrating';

const MASCOT_SRC = `${import.meta.env.BASE_URL}assets/aistudio/image_b6f71674.png`;

interface SteppyMascotProps {
  mood?: MascotMood;
  size?: number;
  className?: string;
  flipHorizontal?: boolean;
}

export const SteppyMascot: React.FC<SteppyMascotProps> = ({
  mood = 'guiding',
  size = 132,
  className = '',
  flipHorizontal = false,
}) => {
  const altByMood: Record<MascotMood, string> = {
    friendly: 'Steppy the compass guide waving hello',
    guiding: 'Steppy pointing with a red arrow to the current step',
    alert: 'Steppy alerting you to pause and check this website',
    celebrating: 'Steppy celebrating your confirmed appointment',
  };

  return (
    <img
      src={MASCOT_SRC}
      alt={altByMood[mood]}
      width={size}
      height={Math.round(size * 1.15)}
      draggable={false}
      style={{
        width: `${size}px`,
        height: 'auto',
        transform: flipHorizontal ? 'scaleX(-1)' : undefined,
      }}
      className={`select-none object-contain mix-blend-multiply pointer-events-none ${className}`}
    />
  );
};

export const SteppyToolbarIcon: React.FC<{ size?: number; className?: string }> = ({
  size = 26,
  className = '',
}) => (
  <span
    style={{ width: size, height: size }}
    className={`inline-flex items-center justify-center rounded-full bg-white overflow-hidden shrink-0 ${className}`}
  >
    <img
      src={MASCOT_SRC}
      alt=""
      aria-hidden="true"
      draggable={false}
      className="w-full h-full object-contain p-0.5"
    />
  </span>
);
