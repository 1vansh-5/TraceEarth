export type RecordingState = 'idle' | 'recording' | 'unsupported';

export function recordCanvas(canvas: HTMLCanvasElement): MediaRecorder | undefined {
  if (!canvas.captureStream || typeof MediaRecorder === 'undefined') return undefined;

  const stream = canvas.captureStream(30);
  const preferred = ['video/webm;codecs=vp9', 'video/webm;codecs=vp8', 'video/webm'];
  const mimeType = preferred.find((type) => MediaRecorder.isTypeSupported(type));
  return new MediaRecorder(stream, mimeType ? { mimeType } : undefined);
}

export function downloadRecording(chunks: BlobPart[], mimeType: string): void {
  const blob = new Blob(chunks, { type: mimeType || 'video/webm' });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = `traceearth-replay-${new Date().toISOString().slice(0, 10)}.webm`;
  anchor.click();
  URL.revokeObjectURL(url);
}
