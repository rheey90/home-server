export function EqIcon({
  color,
  isPlaying
}: {
  color: string;
  isPlaying: boolean;
}) {
  let className = 'w-0.75 rounded-full';

  if (isPlaying) {
    className += ' animate-pulse';
  }
  return (
    <span className="flex items-end gap-0.5 h-3 w-4">
      {[0, 1, 2].map((idx) => (
        <span
          className={className}
          key={idx}
          style={{
            backgroundColor: color,
            height: `${4 + idx * 3}px`,
            animationDuration: `${0.6 + idx * 0.2}s`
          }}
        />
      ))}
    </span>
  );
}
