import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { FiPlay, FiPause, FiRotateCcw } from "react-icons/fi";

// A "video" made of scenes. Each scene shows a look-alike BuildFree screen,
// moves the pointer to the element named by `target`, optionally clicks it,
// and shows a caption. Scenes come from src/content/demos.jsx.

const STAGE_W = 760;
const STAGE_H = 430;
const TICK = 100;

const DemoVideo = ({ demo }) => {
  const { scenes } = demo;
  const wrapRef = useRef(null);
  const stageRef = useRef(null);
  const [scale, setScale] = useState(1);
  const [index, setIndex] = useState(0);
  const [elapsed, setElapsed] = useState(0);
  const elapsedRef = useRef(0);
  const [playing, setPlaying] = useState(false);
  const [started, setStarted] = useState(false);
  const [run, setRun] = useState(0);
  const [cursor, setCursor] = useState({ x: STAGE_W / 2, y: STAGE_H / 2 });

  const scene = scenes[index];
  const duration = scene.duration || 3200;
  const finished = started && !playing && index === scenes.length - 1 && elapsed >= duration;

  // Fit the fixed-size stage to the available width
  useLayoutEffect(() => {
    const el = wrapRef.current;
    // A hidden page reports width 0; keep the last good scale in that case
    const observer = new ResizeObserver(([entry]) => {
      if (entry.contentRect.width > 0) setScale(entry.contentRect.width / STAGE_W);
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Clock: moves through the scenes while playing
  useEffect(() => {
    if (!playing) return;
    const timer = setInterval(() => {
      const next = elapsedRef.current + TICK;
      if (next < duration) {
        elapsedRef.current = next;
        setElapsed(next);
      } else if (index < scenes.length - 1) {
        elapsedRef.current = 0;
        setElapsed(0);
        setIndex(index + 1);
      } else {
        elapsedRef.current = duration;
        setElapsed(duration);
        setPlaying(false);
      }
    }, TICK);
    return () => clearInterval(timer);
  }, [playing, duration, index, scenes.length]);

  // Point at this scene's target once it is on screen
  useEffect(() => {
    if (!scene.target) return;
    const timer = setTimeout(() => {
      const stage = stageRef.current;
      const el = stage?.querySelector(`[data-target="${scene.target}"]`);
      if (!el) return;
      const s = stage.getBoundingClientRect();
      const r = el.getBoundingClientRect();
      setCursor({
        x: (r.left - s.left + r.width / 2) / scale,
        y: (r.top - s.top + r.height / 2) / scale,
      });
    }, 60);
    return () => clearTimeout(timer);
  }, [index, run, scene.target, scale]);

  const jump = (i) => {
    setIndex(i);
    elapsedRef.current = 0;
    setElapsed(0);
    setRun((r) => r + 1);
    setStarted(true);
  };

  const play = () => {
    if (!started || finished) jump(0);
    setPlaying(true);
  };

  const restart = () => {
    jump(0);
    setPlaying(true);
  };

  const clicking = scene.click && elapsed >= 800 && elapsed <= 1300;

  return (
    <div className="overflow-hidden rounded-xl border border-slate-200 bg-zinc-900 shadow-sm">
      {/* Fake browser bar */}
      <div className="flex items-center gap-1.5 bg-zinc-800 px-3 py-2">
        <span className="h-2.5 w-2.5 rounded-full bg-red-400" />
        <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
        <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
        <span className="ml-3 truncate text-[11px] text-zinc-400">
          Demo · {demo.title}
        </span>
      </div>

      <div ref={wrapRef} className="relative bg-white" style={{ height: STAGE_H * scale }}>
        <div
          ref={stageRef}
          className="absolute top-0 left-0 origin-top-left"
          style={{ width: STAGE_W, height: STAGE_H, transform: `scale(${scale})` }}
        >
          <div key={`${index}-${run}`} className="h-full w-full">
            {scene.view()}
          </div>

          {started && scene.target && (
            <div
              className="pointer-events-none absolute z-30 transition-all duration-700 ease-in-out"
              style={{ left: cursor.x, top: cursor.y }}
            >
              {clicking && (
                <span className="absolute -top-4 -left-4 h-8 w-8 animate-ping rounded-full bg-indigo-400/60" />
              )}
              <svg width="20" height="22" viewBox="0 0 20 22" className="drop-shadow">
                <path
                  d="M1 1 L1 17 L5.5 13 L8.5 20 L11.5 18.7 L8.6 12 L14.5 12 Z"
                  fill="#0f172a"
                  stroke="white"
                  strokeWidth="1.5"
                />
              </svg>
            </div>
          )}
        </div>

        {(!started || finished) && (
          <button
            type="button"
            onClick={play}
            className="absolute inset-0 z-40 flex flex-col items-center justify-center gap-3 bg-black/60 text-zinc-50"
          >
            <span className="flex h-16 w-16 items-center justify-center rounded-full bg-zinc-50 text-zinc-900 shadow-lg">
              {finished ? <FiRotateCcw size={26} /> : <FiPlay size={28} className="ml-1" />}
            </span>
            <span className="text-sm font-medium">
              {finished ? "Watch again" : `Play demo · ${scenes.length} steps`}
            </span>
          </button>
        )}
      </div>

      {/* Caption */}
      <div className="min-h-14 bg-zinc-900 px-4 py-3 text-sm text-zinc-50">
        <span className="mr-2 rounded bg-indigo-500 text-zinc-900 px-1.5 py-0.5 text-[11px] font-semibold">
          {index + 1}/{scenes.length}
        </span>
        {scene.caption}
      </div>

      {/* Controls */}
      <div className="flex items-center gap-3 bg-zinc-800 px-3 py-2">
        <button
          type="button"
          onClick={playing ? () => setPlaying(false) : play}
          className="text-zinc-50"
          aria-label={playing ? "Pause" : "Play"}
        >
          {playing ? <FiPause size={16} /> : <FiPlay size={16} />}
        </button>
        <button type="button" onClick={restart} className="text-zinc-300" aria-label="Restart">
          <FiRotateCcw size={15} />
        </button>
        <div className="flex flex-1 gap-1">
          {scenes.map((s, i) => (
            <button
              key={i}
              type="button"
              onClick={() => jump(i)}
              title={s.caption}
              className="h-1.5 flex-1 overflow-hidden rounded-full bg-zinc-600"
            >
              <span
                className="block h-full bg-indigo-400"
                style={{
                  width:
                    i < index ? "100%" : i === index ? `${(elapsed / duration) * 100}%` : "0%",
                }}
              />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default DemoVideo;
