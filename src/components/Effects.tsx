import { useEffect, useRef, type ReactNode } from "react";
import { RoughNotation, RoughNotationGroup } from "react-rough-notation";
import LottieModule from "lottie-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import * as THREE from "three";
import FOGModule from "vanta/dist/vanta.fog.min";

gsap.registerPlugin(ScrollTrigger);

const Lottie =
  (LottieModule as unknown as { default?: typeof LottieModule }).default ??
  LottieModule;

const FOG =
  (FOGModule as unknown as { default?: typeof FOGModule }).default ?? FOGModule;

export const crestAnimation = {
  v: "5.7.4",
  fr: 30,
  ip: 0,
  op: 90,
  w: 120,
  h: 120,
  nm: "Mahligai golden crest pulse",
  ddd: 0,
  assets: [],
  layers: [
    {
      ddd: 0,
      ind: 1,
      ty: 4,
      nm: "Orbit",
      sr: 1,
      ks: {
        o: { a: 0, k: 80 },
        r: {
          a: 1,
          k: [
            { t: 0, s: [0] },
            { t: 90, s: [360] },
          ],
        },
        p: { a: 0, k: [60, 60, 0] },
        a: { a: 0, k: [0, 0, 0] },
        s: {
          a: 1,
          k: [
            { t: 0, s: [82, 82, 100] },
            { t: 45, s: [100, 100, 100] },
            { t: 90, s: [82, 82, 100] },
          ],
        },
      },
      shapes: [
        {
          ty: "el",
          p: { a: 0, k: [0, 0] },
          s: { a: 0, k: [58, 58] },
          nm: "Ellipse",
        },
        {
          ty: "st",
          c: { a: 0, k: [0.713, 0.553, 0.251, 1] },
          o: { a: 0, k: 100 },
          w: { a: 0, k: 2 },
          lc: 2,
          lj: 2,
          nm: "Gold stroke",
        },
        {
          ty: "tr",
          p: { a: 0, k: [0, 0] },
          a: { a: 0, k: [0, 0] },
          s: { a: 0, k: [100, 100] },
          r: { a: 0, k: 0 },
          o: { a: 0, k: 100 },
        },
      ],
    },
  ],
  markers: [],
};

export function Crest({ size = 48 }: { size?: number }) {
  return (
    <Lottie
      animationData={crestAnimation}
      loop
      autoplay
      style={{ width: size, height: size }}
    />
  );
}

export function GlobalMotion() {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.15,
      smoothWheel: true,
      wheelMultiplier: 0.9,
    });
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);
  return null;
}

export function HeroFog() {
  const host = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!host.current) return;
    let effect: { destroy: () => void } | null = null;
    try {
      effect = FOG({
        el: host.current,
        THREE,
        highlightColor: 0xf0e6d6,
        midtoneColor: 0xf8f3eb,
        lowlightColor: 0xdecbb2,
        baseColor: 0xfbf8f3,
        blurFactor: 0.65,
        speed: 1.0,
        zoom: 0.8,
        mouseControls: false,
        touchControls: false,
        gyroControls: false,
        minHeight: 300,
        minWidth: 300,
      });
    } catch {
      /* CSS fallback remains visible when WebGL is unavailable. */
    }
    return () => effect?.destroy();
  }, []);
  return <div ref={host} className="hero-fog" aria-hidden="true" />;
}

export function HeroAnnotations() {
  return (
    <RoughNotationGroup show>
      <RoughNotation
        type="underline"
        color="#B68D40"
        strokeWidth={2}
        padding={3}
        animationDuration={1200}
      >
        Momen Sakral
      </RoughNotation>
    </RoughNotationGroup>
  );
}

export function GoldUnderline({ children }: { children: ReactNode }) {
  return (
    <RoughNotation
      type="underline"
      color="#B68D40"
      strokeWidth={2}
      padding={3}
      animationDuration={1100}
    >
      {children}
    </RoughNotation>
  );
}

export function GoldCircle({ children }: { children: ReactNode }) {
  return (
    <RoughNotation
      type="circle"
      color="#B68D40"
      strokeWidth={2}
      padding={5}
      animationDuration={1100}
      show
    >
      {children}
    </RoughNotation>
  );
}
