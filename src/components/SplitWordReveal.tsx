import { useEffect, useMemo, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger);
type Props = { text: string; className?: string; trigger?: boolean };
export default function SplitWordReveal({
  text,
  className = "",
  trigger = true,
}: Props) {
  const root = useRef<HTMLSpanElement>(null);
  const words = useMemo(() => text.split(" "), [text]);
  useEffect(() => {
    if (!root.current) return;
    const ctx = gsap.context(() => {
      const targets = root.current?.querySelectorAll(".reveal-word");
      if (!targets?.length) return;

      gsap.fromTo(
        targets,
        { y: "100%", opacity: 0 },
        {
          y: "0%",
          opacity: 1,
          duration: 1.05,
          stagger: 0.045,
          ease: "power3.out",
          ...(trigger
            ? {
                scrollTrigger: {
                  trigger: root.current,
                  start: "top 85%",
                  once: true,
                },
              }
            : {}),
        },
      );
    }, root);
    return () => ctx.revert();
  }, [text, trigger]);
  return (
    <span ref={root} className={className} aria-label={text}>
      {words.map((word, i) => (
        <span key={`${word}-${i}`} className="word-mask">
          <span className="reveal-word" aria-hidden="true">
            {word}
            {i < words.length - 1 ? "\u00a0" : ""}
          </span>
        </span>
      ))}
    </span>
  );
}
