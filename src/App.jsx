import React, { useEffect, useRef, useState } from "react";

const INITIAL_ROTATION = { x: 0, y: 0 };
const SHEET_COUNT = 16;
const SHEET_GAP = 42;
const MAX_SHEET_OFFSET = 90;

const colors = {
  bg: "#e6e6e1",
  sheet: "#ffffff",
  sheetAlt: "#f4f4f1",
  ink: "#111111",
  line: "#151515",
  muted: "#777777",
  mint: "#00d6a3",
  lime: "#c8ff00",
  orange: "#ff8a00",
  dark: "#1c1c1c",
};

const sheetTypes = [
  "surface",
  "directory",
  "log",
  "metadata",
  "cache",
  "backup",
  "cookie",
  "route",
  "packet",
  "cdn",
  "auth",
  "queue",
  "database",
  "mirror",
  "server",
  "disk",
  "rack",
  "fan",
  "cooling",
  "water",
  "heat",
  "power",
  "grid",
  "land",
  "labor",
  "residue",
];

const sheets = Array.from({ length: SHEET_COUNT }).map((_, index) => {
  const kind = sheetTypes[index % sheetTypes.length];
  return {
    name: kind,
    index,
    z: `calc(var(--frontZ) - ${index * SHEET_GAP}px)`,
    opacity: index === 0 ? 1 : Math.max(0.5, 0.92 - index * 0.018),
    kind,
  };
});

const createInitialOffsets = () =>
  Array.from({ length: SHEET_COUNT }).map(() => ({ x: 0, y: 0 }));

function clamp(value, min, max) {
  return Math.max(min, Math.min(max, value));
}

function CloudIcon() {
  return (
    <div className="relative mx-auto h-[198px] w-[312px]">
      <div className="absolute left-[38px] top-[80px] h-[88px] w-[202px] rounded-full border border-black bg-white" />
      <div className="absolute left-[84px] top-[38px] h-[132px] w-[132px] rounded-full border border-black bg-white" />
      <div className="absolute left-[174px] top-[64px] h-[108px] w-[108px] rounded-full border border-black bg-white" />
      <div className="absolute left-[46px] top-[101px] h-[66px] w-[238px] bg-white" />
      <div className="absolute left-[78px] top-[133px] h-px w-[172px] bg-black/40" />
      <p className="absolute left-[86px] top-[150px] font-mono text-[10px] uppercase tracking-tight text-black/45">
        light / remote / everywhere
      </p>
    </div>
  );
}

function CorporateSurface() {
  return (
    <div className="grid h-full grid-rows-[auto_1fr_auto] bg-white font-sans text-[12px] leading-none text-black">
      <header className="grid grid-cols-[1fr_76px_76px] border-b border-black/20 bg-white sm:grid-cols-[150px_1fr_82px_82px_82px] lg:grid-cols-[180px_1fr_96px_96px_96px]">
        <div className="flex items-center border-r border-black/20 px-3 py-3 font-semibold sm:px-4">
          CloudWorks™
        </div>
        <div className="hidden items-center gap-4 px-4 text-[11px] uppercase text-black/55 sm:flex lg:gap-5">
          <span>storage</span>
          <span>sync</span>
          <span>security</span>
          <span>enterprise</span>
        </div>
        <button className="border-l border-black/20 bg-white text-[11px] uppercase">
          sign in
        </button>
        <button className="border-l border-black/20 bg-white text-[11px] uppercase">
          upload
        </button>
        <button className="hidden border-l border-black/20 bg-[#00d6a3] text-[11px] uppercase sm:block">
          sync
        </button>
      </header>

      <div className="grid min-h-0 grid-rows-[1fr_auto] sm:grid-cols-[1fr_260px] sm:grid-rows-none lg:grid-cols-[1fr_340px]">
        <section className="flex min-h-0 flex-col justify-between border-b border-black/20 p-4 sm:border-b-0 sm:border-r sm:p-6 lg:p-8">
          <div>
            <div className="mb-5 flex flex-wrap gap-2 font-mono text-[10px] uppercase text-black/55 lg:mb-8">
              <span className="border border-black/25 px-2 py-1">cloud.directory</span>
              <span className="border border-black/25 px-2 py-1">weightless access</span>
              <span className="hidden border border-black/25 px-2 py-1 md:inline">location: cloud</span>
            </div>

            <h1 className="max-w-[760px] text-[42px] font-normal leading-[0.92] sm:text-[54px] lg:text-[82px]">
              Your information, lighter than ever.
            </h1>

            <p className="mt-4 max-w-[510px] text-[14px] leading-[1.35] text-black/62 lg:mt-6 lg:text-[16px]">
              Store, sync, and access your files from anywhere. No weight. No visible location. No surface friction.
            </p>
          </div>

          <div className="mt-5 grid grid-cols-2 gap-2 font-mono text-[10px] uppercase leading-[1.1] sm:grid-cols-4 lg:mt-0 lg:gap-3">
            {[
              ["weight", "0 g"],
              ["place", "cloud"],
              ["speed", "instant"],
              ["status", "clean"],
            ].map(([a, b]) => (
              <div key={a} className="border border-black/30 bg-[#f4f4f1] p-2 lg:p-3">
                <p className="mb-2 text-black/48 lg:mb-4">{a}</p>
                <p className="text-[16px] text-black lg:text-[18px]">{b}</p>
              </div>
            ))}
          </div>
        </section>

        <aside className="grid min-h-[160px] bg-[#f9f9f7] sm:grid-rows-[1fr_74px_74px] lg:grid-rows-[1fr_86px_86px]">
          <div className="flex items-center justify-center p-3 sm:border-b sm:border-black/20 lg:p-4">
            <CloudIcon />
          </div>
          <div className="hidden border-b border-black/20 font-mono text-[10px] uppercase sm:grid sm:grid-cols-2 sm:grid-rows-none">
            <div className="border-r border-black/20 p-3">
              <p className="mb-3 text-black/45">service</p>
              <p className="text-[20px] lg:text-[24px]">online</p>
            </div>
            <div className="p-3">
              <p className="mb-3 text-black/45">copy</p>
              <p className="text-[20px] lg:text-[24px]">auto</p>
            </div>
          </div>
          <div className="hidden grid-cols-3 font-mono text-[10px] uppercase sm:grid">
            {["safe", "remote", "invisible"].map((word, i) => (
              <div
                key={word}
                className="flex items-center justify-center border-r border-black/20 last:border-r-0"
                style={{ background: i === 1 ? colors.mint : "white" }}
              >
                {word}
              </div>
            ))}
          </div>
        </aside>
      </div>

      <footer className="grid grid-cols-4 border-t border-black/20 bg-white font-mono text-[10px] uppercase sm:grid-cols-8">
        {["cloud", "wireless", "stream", "sync", "backup", "cache", "share", "delete"].map((word, i) => (
          <div
            key={word}
            className="flex items-center justify-center border-r border-black/20 last:border-r-0"
            style={{
              background: i === 0 ? colors.dark : i === 3 ? colors.mint : "white",
              color: i === 0 ? "white" : "black",
            }}
          >
            {word}
          </div>
        ))}
      </footer>
    </div>
  );
}

function TextLayer({ name, index }) {
  const rows = 22;
  return (
    <div className="h-full bg-white/88 p-4 font-mono text-[9px] leading-[1.18] text-black">
      <div className="mb-3 inline-block border border-black bg-white px-2 py-1 text-[10px] uppercase">
        {String(index).padStart(2, "0")} / {name}
      </div>
      {Array.from({ length: rows }).map((_, i) => (
        <p key={i} className={i % 8 === 0 ? "bg-black px-1 text-white" : ""}>
          {String(i + 1).padStart(2, "0")} {name}/object/{index * 101 + i * 17}.dat - {8 + ((i + index) % 38)}kb - trace=true
        </p>
      ))}
    </div>
  );
}

function NodeLayer({ name, index }) {
  return (
    <svg viewBox="0 0 1200 620" className="h-full w-full bg-white/82">
      <rect x="20" y="20" width="190" height="28" fill="white" stroke="black" strokeWidth="1.5" />
      <text x="32" y="39" fontFamily="monospace" fontSize="14" fill="black">
        {String(index).padStart(2, "0")} / {name.toUpperCase()}
      </text>
      <g fill="none" stroke="black" strokeWidth="1.7" opacity="0.78">
        <path d="M40 130 C210 30 320 176 470 104 S780 46 1150 180" />
        <path d="M42 500 C190 320 410 560 570 390 S840 260 1150 500" />
        <path d="M180 40 C340 230 230 390 455 485 S820 585 1050 110" />
        <path d="M80 315 L270 315 L270 180 L500 180 L500 430 L820 430 L820 260 L1120 260" />
      </g>
      <g>
        {Array.from({ length: 30 }).map((_, i) => (
          <circle
            key={i}
            cx={70 + (i % 15) * 76}
            cy={125 + Math.floor(i / 15) * 340 + (i % 2) * 48}
            r={7 + (i % 3) * 2}
            fill={i % 9 === 0 ? colors.mint : i % 13 === 0 ? colors.lime : "white"}
            stroke="black"
            strokeWidth="1.5"
          />
        ))}
      </g>
    </svg>
  );
}

function FragmentLayer({ name, index }) {
  return (
    <div className="relative h-full overflow-hidden bg-white/84 p-4">
      <div className="absolute left-4 top-4 z-10 border border-black bg-white px-2 py-1 font-mono text-[10px] uppercase">
        {String(index).padStart(2, "0")} / {name}
      </div>
      {Array.from({ length: 46 }).map((_, i) => (
        <div
          key={i}
          className="absolute border border-black bg-white font-mono text-[8px] leading-none text-black"
          style={{
            left: `${3 + ((i * 11 + index * 3) % 91)}%`,
            top: `${7 + ((i * 19 + index * 5) % 80)}%`,
            width: `${22 + (i % 5) * 14}px`,
            height: `${15 + (i % 4) * 9}px`,
            background: i % 11 === 0 ? colors.mint : i % 17 === 0 ? colors.lime : "white",
          }}
        >
          copy
        </div>
      ))}
    </div>
  );
}

function MachineLayer({ name, index }) {
  return (
    <div className="relative h-full overflow-hidden bg-white/82">
      <div className="absolute left-4 top-4 z-10 border border-black bg-white px-2 py-1 font-mono text-[10px] uppercase">
        {String(index).padStart(2, "0")} / {name}
      </div>
      {Array.from({ length: 22 }).map((_, i) => (
        <div
          key={i}
          className="absolute border border-black bg-[#f4f4f1]"
          style={{
            left: `${5 + ((i * 17 + index * 4) % 87)}%`,
            top: `${9 + ((i * 23 + index * 3) % 76)}%`,
            width: `${36 + (i % 4) * 22}px`,
            height: `${36 + (i % 3) * 20}px`,
            borderRadius: i % 3 === 0 ? "999px" : "0",
            background: i % 10 === 0 ? colors.orange : i % 14 === 0 ? colors.mint : colors.sheetAlt,
          }}
        />
      ))}
      <div className="absolute left-0 top-1/2 w-full border-t border-dashed border-black/65" />
      <div className="absolute left-1/3 top-0 h-full border-l border-dashed border-black/65" />
      <div className="absolute left-2/3 top-0 h-full border-l border-dashed border-black/35" />
    </div>
  );
}

function GridLayer({ name, index }) {
  return (
    <div className="relative h-full overflow-hidden bg-white/82 p-4">
      <div className="absolute left-4 top-4 z-10 border border-black bg-white px-2 py-1 font-mono text-[10px] uppercase">
        {String(index).padStart(2, "0")} / {name}
      </div>
      <div className="grid h-full grid-cols-20 grid-rows-10 gap-[1px] bg-black p-[1px] opacity-70">
        {Array.from({ length: 200 }).map((_, i) => (
          <div
            key={i}
            style={{
              background:
                i % 29 === 0
                  ? colors.orange
                  : i % 41 === 0
                    ? colors.mint
                    : i % 53 === 0
                      ? colors.lime
                      : colors.sheet,
            }}
          />
        ))}
      </div>
    </div>
  );
}

function SheetContent({ kind, index }) {
  if (kind === "surface") return <CorporateSurface />;
  if (["log", "metadata", "cookie", "auth", "queue", "database", "labor", "residue"].includes(kind)) {
    return <TextLayer name={kind} index={index} />;
  }
  if (["route", "packet", "cdn"].includes(kind)) {
    return <NodeLayer name={kind} index={index} />;
  }
  if (["cache", "backup", "mirror"].includes(kind)) {
    return <FragmentLayer name={kind} index={index} />;
  }
  if (["server", "disk", "rack", "fan", "cooling", "water", "heat"].includes(kind)) {
    return <MachineLayer name={kind} index={index} />;
  }
  return <GridLayer name={kind} index={index} />;
}

export default function WhereIsTheCloudPrototype() {
  const [dragging, setDragging] = useState(false);
  const [activeSheet, setActiveSheet] = useState(null);
  const activeSheetRef = useRef(null);
  const [sheetOffsets, setSheetOffsets] = useState(createInitialOffsets);
  const [, forceRender] = useState(0);
  const target = useRef({ ...INITIAL_ROTATION });
  const current = useRef({ ...INITIAL_ROTATION });
  const velocity = useRef({ x: 0, y: 0 });
  const last = useRef({ x: 0, y: 0 });
  const dragMode = useRef("rotate");
  const dragStart = useRef({ x: 0, y: 0 });
  const offsetStart = useRef({ x: 0, y: 0 });
  const frame = useRef(null);

  useEffect(() => {
    const tick = () => {
      const dx = target.current.x - current.current.x;
      const dy = target.current.y - current.current.y;
      velocity.current.x = velocity.current.x * 0.86 + dx * 0.055;
      velocity.current.y = velocity.current.y * 0.86 + dy * 0.055;
      current.current.x += velocity.current.x;
      current.current.y += velocity.current.y;
      forceRender((v) => (v + 1) % 100000);
      frame.current = requestAnimationFrame(tick);
    };
    frame.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame.current);
  }, []);

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key.toLowerCase() === "r") {
        reset();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const startDrag = (e) => {
    dragMode.current = "rotate";
    setDragging(true);
    last.current = { x: e.clientX, y: e.clientY };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const startSheetDrag = (e, index) => {
    e.stopPropagation();
    dragMode.current = "sheet";
    setDragging(true);
    setActiveSheet(index);
    activeSheetRef.current = index;
    dragStart.current = { x: e.clientX, y: e.clientY };
    offsetStart.current = { ...sheetOffsets[index] };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const moveDrag = (e) => {
    if (!dragging) return;

    if (dragMode.current === "sheet" && activeSheetRef.current !== null) {
      const dx = e.clientX - dragStart.current.x;
      const dy = e.clientY - dragStart.current.y;
      const selected = activeSheetRef.current;
      setSheetOffsets((prev) =>
        prev.map((offset, i) =>
          i === selected
            ? {
                x: clamp(offsetStart.current.x + dx, -MAX_SHEET_OFFSET, MAX_SHEET_OFFSET),
                y: clamp(offsetStart.current.y + dy, -MAX_SHEET_OFFSET, MAX_SHEET_OFFSET),
              }
            : offset
        )
      );
      return;
    }

    const dx = e.clientX - last.current.x;
    const dy = e.clientY - last.current.y;
    last.current = { x: e.clientX, y: e.clientY };
    target.current = {
      x: clamp(target.current.x - dy * 0.13, -38, 38),
      y: clamp(target.current.y + dx * 0.13, -66, 66),
    };
  };

  const endDrag = () => {
    setDragging(false);
    setActiveSheet(null);
    activeSheetRef.current = null;
    dragMode.current = "rotate";
  };

  const reset = () => {
    target.current = { ...INITIAL_ROTATION };
    current.current = { ...INITIAL_ROTATION };
    velocity.current = { x: 0, y: 0 };
    setDragging(false);
    setActiveSheet(null);
    activeSheetRef.current = null;
    dragMode.current = "rotate";
    setSheetOffsets(createInitialOffsets());
    forceRender((v) => (v + 1) % 100000);
  };

  return (
    <main className="min-h-screen w-full overflow-hidden select-none bg-[#e6e6e1] text-black">
      <div className="absolute left-0 top-0 z-30 grid w-full grid-cols-[1fr_76px] border-b border-black bg-white font-mono text-[10px] uppercase leading-none sm:grid-cols-[1fr_110px_162px] sm:text-[11px]">
        <div className="px-2 py-[8px]">
          WHERE IS THE CLOUD? <span className="ml-4 bg-[#00d6a3] px-1">drag the flat page</span>
        </div>
        <button onClick={reset} className="border-l border-black bg-white px-2 py-[8px] hover:bg-black hover:text-white">
          reset
        </button>
        <div className="hidden border-l border-black bg-[#f4f4f1] px-2 py-[8px] sm:block">{SHEET_COUNT} stacked sheets</div>
      </div>

      <div className="pointer-events-none absolute left-1/2 top-[38px] z-30 w-[calc(100%-24px)] max-w-[520px] -translate-x-1/2 border border-black bg-white/92 px-3 py-2 text-center font-mono text-[10px] uppercase leading-[1.25] sm:top-[46px]">
        Drag front page to rotate. Drag inner sheets to offset. Press R to reset.
      </div>

      <section
        className="flex min-h-screen w-full touch-none items-center justify-center px-3 pt-12 cursor-grab active:cursor-grabbing sm:px-5"
        style={{ perspective: "2200px" }}
        onPointerDown={startDrag}
        onPointerMove={moveDrag}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
      >
        <div
          className="relative"
          style={{
            "--w": "min(94vw, 1320px)",
            "--h": "min(74vh, 720px)",
            "--frontZ": "0px",
            width: "var(--w)",
            height: "var(--h)",
            transformStyle: "preserve-3d",
            transform: `rotateX(${current.current.x}deg) rotateY(${current.current.y}deg)`,
          }}
        >
          {[...sheets].reverse().map((sheet) => {
            const index = sheet.index;
            const isSurface = index === 0;

            return (
              <div
                key={`${sheet.name}-${index}`}
                className={`absolute left-0 top-0 h-full w-full overflow-hidden border border-black ${
                  isSurface
                    ? "cursor-grab active:cursor-grabbing"
                    : "cursor-move transition-[box-shadow,filter] hover:brightness-[0.98] hover:shadow-[8px_8px_0_rgba(0,0,0,0.36)] active:cursor-grabbing"
                }`}
                onPointerDown={isSurface ? undefined : (e) => startSheetDrag(e, index)}
                style={{
                  transform: `translateX(${sheetOffsets[index].x}px) translateY(${sheetOffsets[index].y}px) translateZ(${sheet.z})`,
                  background: index === 0 ? colors.sheet : `${colors.sheet}dd`,
                  opacity: sheet.opacity,
                  boxShadow:
                    activeSheet === index
                      ? "16px 16px 0 rgba(0,0,0,0.72)"
                      : index === 0
                        ? "10px 10px 0 rgba(0,0,0,0.85)"
                        : "0 0 0 1px rgba(0,0,0,0.05)",
                  backfaceVisibility: "visible",
                }}
              >
                <SheetContent kind={sheet.kind} index={index} />
              </div>
            );
          })}
        </div>
      </section>

      <div className="absolute bottom-0 left-0 z-30 grid w-full grid-cols-4 border-t border-black bg-white font-mono text-[10px] uppercase leading-none sm:grid-cols-8">
        {["surface", "gap", "log", "gap", "cache", "gap", "machine", "infrastructure"].map((word, i) => (
          <div
            key={`${word}-${i}`}
            className="border-r border-black px-2 py-[7px] last:border-r-0"
            style={{ background: i % 2 ? colors.bg : "white" }}
          >
            {word}
          </div>
        ))}
      </div>
    </main>
  );
}
