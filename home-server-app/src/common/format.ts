function format(seconds: number): string {
  const secondsFormatted = Math.max(0, Math.floor(seconds));

  return `${Math.floor(secondsFormatted / 60)}:${String(secondsFormatted % 60).padStart(2, '0')}`;
}

export default format;
