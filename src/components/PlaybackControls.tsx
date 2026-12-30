import { PLAYBACK_SPEED } from "../config/limits";
import { usePlayback } from "../hooks/usePlayback";

const BUTTON = "";

export function PlaybackControls({
  playback,
}: {
  playback: ReturnType<typeof usePlayback>;
}) {
  const { position, length, isPlaying, speed, setSpeed, seek, toggle } =
    playback;

  return (
    <div className="">
      <input
        type="range"
        className=""
        min={0}
        max={length}
        value={position}
        onChange={(event) => seek(Number(event.target.value))}
      />

      <div className="flex flex-wrap items-center gap-2">
        <button type="button" className={BUTTON} onClick={() => seek(0)}>
          Reset
        </button>
        <button
          type="button"
          className={BUTTON}
          onClick={() => seek(position - 1)}
        >
          Back
        </button>
        <button type="button" className={BUTTON} onClick={toggle}>
          {isPlaying ? "Pause" : " Play"}
        </button>
        <button
          type="button"
          className={BUTTON}
          onClick={() => seek(position + 1)}
        >
          Forward
        </button>

        <span className="">
          Step {position} of {length}
        </span>

        <label className="">
          Speed: {speed}/s
          <input
            type="range"
            className=""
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
