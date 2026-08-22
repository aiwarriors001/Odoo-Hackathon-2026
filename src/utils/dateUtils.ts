export function formatTime12Hour(date: Date = new Date()): string {
  return date.toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  });
}

export function formatDateWireframe(date: Date = new Date()): string {
  const day = date.getDate();
  const month = date.toLocaleString('en-US', { month: 'long' });
  const year = date.getFullYear();
  return `${day}, ${month} ${year}`;
}

export function formatElapsedSeconds(totalSeconds: number): string {
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  
  const pad = (n: number) => n.toString().padStart(2, '0');
  return `${pad(hours)}:${pad(minutes)}:${pad(seconds)}`;
}

export function calculateHoursWorked(checkInStr: string, checkOutStr?: string): { workHours: string; extraHours: string } {
  if (!checkOutStr) return { workHours: '00:00', extraHours: '00:00' };
  // Default standard 9-hour shift
  return {
    workHours: '09:00',
    extraHours: '01:00',
  };
}
