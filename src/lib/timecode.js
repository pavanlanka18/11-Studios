// SMPTE-style HH:MM:SS:FF at 25 fps.
export function formatTimecode(seconds, fps = 25) {
  const totalFrames = Math.max(0, Math.round(seconds * fps))
  const ff = totalFrames % fps
  const s = Math.floor(totalFrames / fps)
  const pad = (n) => String(n).padStart(2, '0')
  return `${pad(Math.floor(s / 3600))}:${pad(Math.floor(s / 60) % 60)}:${pad(s % 60)}:${pad(ff)}`
}
