import { PLAYBACK_SPEED } from "../config/limits";
import { usePlayback } from "../hooks/usePlayback";

export function PlaybackControls({
  playback,
}: {
  playback: ReturnType<typeof usePlayback>;
}) {
  const { position, length, isPlaying, speed, setSpeed, seek, toggle } =
    playback;

  return (
    <div className="space-y-2 w-4/5">
      <input
        type="range"
        className="w-full accent-primary"
        min={0}
        max={length}
        value={position}
        onChange={(event) => seek(Number(event.target.value))}
      />

      <div className="flex flex-wrap items-center gap-2">
        <button type="button" className="btn" onClick={() => seek(0)}>
          Reset
        </button>
        <button
          type="button"
          className="btn"
          onClick={() => seek(position - 1)}
        >
          Back
        </button>
        <button type="button" className="btn" onClick={toggle}>
          {isPlaying ? "Pause" : " Play"}
        </button>
        <button
          type="button"
          className="btn"
          onClick={() => seek(position + 1)}
        >
          Forward
        </button>

        <span className="text-muted-foreground">
          Step {position} of {length}
        </span>

        <label className="flex items-center gap-2 ml-auto">
          Speed: {speed}/s
          <input
            type="range"
            className="accent-primary"
            min={PLAYBACK_SPEED.min}
            max={PLAYBACK_SPEED.max}
            value={speed}
            onChange={(event) => setSpeed(Number(event.target.value))}
          />
        </label>
      </div>
    </div>
  );
}
