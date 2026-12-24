interface NepalLineMapProps {
  variant?: 'light' | 'dark';
  className?: string;
}

const NEPAL_MAP_IMAGE_URL = '/assets/aistudio/image_12825534.png';

export function NepalLineMap({
  variant = 'light',
  className = '',
}: NepalLineMapProps) {
  const imageClasses =
    variant === 'dark'
      ? 'grayscale contrast-[1.7] invert mix-blend-screen opacity-[0.38]'
      : 'mix-blend-multiply opacity-[0.32]';

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none select-none overflow-hidden ${className}`}
    >
      <img
        src={NEPAL_MAP_IMAGE_URL}
        alt=""
        referrerPolicy="no-referrer"
        className={`w-full h-full max-w-5xl object-contain ${imageClasses}`}
      />
    </div>
  );
}
