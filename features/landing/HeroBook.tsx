"use client";

import { BookOpen } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { ROUTES } from "@/lib/navigation";

const MAX = 4;
const TURN_MS = 1700;

interface Plate {
  src: string;
  alt: string;
  caption: string;
  place: string;
}

const PLATES: Record<string, Plate> = {
  rosetta: {
    src: "/images/artifacts/rosetta-stone.jpg",
    alt: "Rosetta Stone",
    caption: "The Rosetta Stone",
    place: "Egypt · 196 BCE",
  },
  mask: {
    src: "/images/artifacts/tutankhamun-mask.jpg",
    alt: "Mask of Tutankhamun",
    caption: "Mask of Tutankhamun",
    place: "Thebes · 1323 BCE",
  },
  bath: {
    src: "/images/artifacts/great-bath.jpg",
    alt: "The Great Bath of Mohenjo-daro",
    caption: "The Great Bath",
    place: "Indus Valley · 2500 BCE",
  },
  nataraja: {
    src: "/images/artifacts/chola-nataraja.jpg",
    alt: "Chola Nataraja bronze",
    caption: "Chola Nataraja",
    place: "Tamil Nadu · 11th c.",
  },
  qutb: {
    src: "/images/artifacts/qutb-minar.jpg",
    alt: "Qutb Minar",
    caption: "Qutb Minar",
    place: "Delhi · 1199 CE",
  },
  harmandir: {
    src: "/images/artifacts/harmandir-sahib.jpg",
    alt: "Harmandir Sahib",
    caption: "Harmandir Sahib",
    place: "Amritsar · 1604 CE",
  },
};

function Illustration({ plate, label }: { plate: Plate; label: string }) {
  return (
    <figure className="hbook-plate">
      <p className="hbook-eyebrow">{label}</p>
      <div className="hbook-frame">
        <div className="hbook-photo">
          <Image
            src={plate.src}
            alt={plate.alt}
            fill
            sizes="(min-width: 1024px) 18vw, 40vw"
            className="object-cover"
          />
        </div>
      </div>
      <figcaption>
        <span className="hbook-caption">{plate.caption}</span>
        <span className="hbook-eyebrow">{plate.place}</span>
      </figcaption>
    </figure>
  );
}

function TextPage({
  eyebrow,
  title,
  text,
  plate,
}: {
  eyebrow: string;
  title: string;
  text: string;
  plate: Plate;
}) {
  return (
    <div className="hbook-text">
      <p className="hbook-eyebrow">{eyebrow}</p>
      <h3 className="hbook-title">{title}</h3>
      <span aria-hidden="true" className="hbook-orn">
        ❦
      </span>
      <p className="hbook-copy">{text}</p>
      <div className="hbook-mini">
        <Image
          src={plate.src}
          alt={plate.alt}
          fill
          sizes="(min-width: 1024px) 14vw, 30vw"
          className="object-cover"
        />
      </div>
    </div>
  );
}

function Endpaper({ children }: { children?: ReactNode }) {
  return <div className="hbook-endpaper">{children}</div>;
}

interface LeafDef {
  front: ReactNode;
  back: ReactNode;
  cover?: boolean;
}

const LEAVES: LeafDef[] = [
  {
    cover: true,
    front: (
      <div className="hbook-cover-frame">
        <p className="hbook-gilt hbook-cover-small">A Chronicle of</p>
        <span aria-hidden="true" className="hbook-gilt hbook-cover-orn">
          ❦
        </span>
        <h3 className="hbook-gilt hbook-cover-title">Civilizations</h3>
        <span aria-hidden="true" className="hbook-gilt hbook-cover-orn">
          ❦
        </span>
        <p className="hbook-gilt hbook-cover-small">Heritage</p>
      </div>
    ),
    back: (
      <Endpaper>
        <p className="hbook-eyebrow">Ex Libris</p>
        <span aria-hidden="true" className="hbook-orn hbook-orn-big">
          ❦
        </span>
        <p className="hbook-quote">“We are what remains of everything that came before us.”</p>
      </Endpaper>
    ),
  },
  {
    front: <Illustration plate={PLATES.rosetta} label="Plate I" />,
    back: (
      <TextPage
        eyebrow="Chapter I"
        title="The Nile"
        text="Along a river of silt and sun, scribes, priests and pharaohs wrote the first great chapters of the human story."
        plate={PLATES.mask}
      />
    ),
  },
  {
    front: <Illustration plate={PLATES.bath} label="Plate II" />,
    back: (
      <TextPage
        eyebrow="Chapter II"
        title="The Indus"
        text="Planned cities, drains and bathing pools rose from the plains long before the age of empires."
        plate={PLATES.nataraja}
      />
    ),
  },
  {
    front: <Illustration plate={PLATES.qutb} label="Plate III" />,
    back: <Illustration plate={PLATES.harmandir} label="Plate IV" />,
  },
];

function useReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(query.matches);
    const onChange = () => setReduced(query.matches);
    query.addEventListener("change", onChange);
    return () => query.removeEventListener("change", onChange);
  }, []);
  return reduced;
}

const DUST = Array.from({ length: 26 }, (_, i) => ({
  x: (i * 37 + 11) % 100,
  y: (i * 53 + 17) % 100,
  size: 1.5 + ((i * 7) % 5) * 0.7,
  dur: 9 + ((i * 5) % 9),
  delay: -((i * 3) % 14),
  drift: ((i * 13) % 40) - 20,
}));

export default function HeroBook() {
  const reduced = useReducedMotion();
  const [count, setCount] = useState(0);
  const [dir, setDir] = useState<1 | -1>(1);
  const [turning, setTurning] = useState<{ leaf: number; dir: 1 | -1 } | null>(null);
  const turnTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const tiltRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (reduced) {
      setCount(2);
      setTurning(null);
      return;
    }
    let wait: number;
    let action: () => void;
    if (count === MAX && dir === 1) {
      wait = 4800;
      action = () => setDir(-1);
    } else if (count === 0 && dir === -1) {
      wait = 1600;
      action = () => setDir(1);
    } else {
      wait = count === 0 ? 1100 : dir === 1 ? 3600 : 1900;
      action = () => {
        const leaf = dir === 1 ? count : count - 1;
        setTurning({ leaf, dir });
        setCount(count + dir);
        clearTimeout(turnTimer.current);
        turnTimer.current = setTimeout(() => setTurning(null), TURN_MS);
      };
    }
    const timer = setTimeout(action, wait);
    return () => clearTimeout(timer);
  }, [count, dir, reduced]);

  useEffect(() => () => clearTimeout(turnTimer.current), []);

  useEffect(() => {
    if (reduced) return;
    const query = window.matchMedia("(hover: hover) and (pointer: fine)");
    if (!query.matches) return;
    const target = { x: 0, y: 0 };
    const current = { x: 0, y: 0 };
    let frame = 0;
    const tick = () => {
      current.x += (target.x - current.x) * 0.06;
      current.y += (target.y - current.y) * 0.06;
      const el = tiltRef.current;
      if (el) {
        el.style.setProperty("--ry", `${(current.x * 9).toFixed(2)}deg`);
        el.style.setProperty("--rx", `${(-current.y * 6).toFixed(2)}deg`);
        el.style.setProperty("--tx", `${(current.x * 14).toFixed(2)}px`);
        el.style.setProperty("--ty", `${(current.y * 10).toFixed(2)}px`);
      }
      frame = requestAnimationFrame(tick);
    };
    const onMove = (event: PointerEvent) => {
      target.x = (event.clientX / window.innerWidth - 0.5) * 2;
      target.y = (event.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    frame = requestAnimationFrame(tick);
    return () => {
      window.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(frame);
    };
  }, [reduced]);

  const total = LEAVES.length;
  const open = count > 0;

  return (
    <div className="hbook-wrap" data-open={open}>
      <div className="hbook-aura" aria-hidden="true" />
      <div className="hbook-dust" aria-hidden="true">
        {DUST.map((d, i) => (
          <span
            key={i}
            style={
              {
                "--x": `${d.x}%`,
                "--y": `${d.y}%`,
                "--s": `${d.size}px`,
                "--d": `${d.dur}s`,
                "--delay": `${d.delay}s`,
                "--dx": `${d.drift}px`,
              } as CSSProperties
            }
          />
        ))}
      </div>

      <div className="hbook-stage" aria-hidden="true">
        <div className="hbook-float">
          <div ref={tiltRef} className="hbook-tilt">
            <div className="hbook-floor" />
            <div className="hbook" data-open={open}>
              <div className="hbook-stack" data-side="right" />
              <div className="hbook-stack" data-side="left" data-visible={open} />
              <div className="hbook-leaf hbook-base">
                <div className="hbook-face hbook-paper" data-side="right">
                  <Endpaper>
                    <span aria-hidden="true" className="hbook-orn hbook-orn-big">
                      ❦
                    </span>
                    <p className="hbook-eyebrow">The story continues</p>
                  </Endpaper>
                </div>
              </div>
              {LEAVES.map((leaf, k) => {
                const flipped = k < count;
                const isTurning = turning?.leaf === k;
                const lz = isTurning ? 3 : flipped ? -(total - k) * 0.6 : -k * 0.6;
                return (
                  <div
                    key={k}
                    className="hbook-leaf"
                    data-flipped={flipped}
                    data-turn={isTurning ? (turning.dir === 1 ? "fwd" : "back") : undefined}
                    style={{ "--lz": `${lz}px` } as CSSProperties}
                  >
                    <div className="hbook-sheet">
                      <div
                        className={`hbook-face hbook-front ${leaf.cover ? "hbook-cover" : "hbook-paper"}`}
                        data-side="right"
                      >
                        {leaf.front}
                      </div>
                      <div
                        className={`hbook-face hbook-back ${leaf.cover ? "hbook-cover-in" : "hbook-paper"}`}
                        data-side="left"
                      >
                        {leaf.back}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      <Link href={ROUTES.explore} className="hbook-cta">
        <BookOpen className="size-4" aria-hidden="true" />
        Open the history book
      </Link>
    </div>
  );
}
