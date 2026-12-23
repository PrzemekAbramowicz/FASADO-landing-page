import { useRef, type ReactNode, type TouchEvent } from "react";
import { ArrowUpRight, ArrowLeft, ArrowRight, Phone } from "lucide-react";
export const num = (i: number) => String(i + 1).padStart(2, "0");
export const logo = (
  <a href="#start" className="logo">
    <img src="/fasado.svg" width="206" height="44" alt="FASADO" />
  </a>
);
export const phone = (
  <a className="phone" href="tel:+48500000000">
    <Phone size={18} />
    500 000 000
  </a>
);
export const mail = (
  <a href="mailto:kontakt@fasado.example">kontakt@fasado.example</a>
);
export function CTA({
  children = "Bezpłatna wycena",
  href = "#wycena",
  action,
}: {
  children?: ReactNode;
  href?: string;
  action?: () => void;
}) {
  return (
    <a className="cta" href={href} onClick={action}>
      {children}
      <ArrowUpRight />
    </a>
  );
}
export function Photo({
  name,
  alt,
  main = false,
  sizes = "(max-width: 760px) 100vw, 50vw",
}: {
  name: string;
  alt: string;
  main?: boolean;
  sizes?: string;
}) {
  const path = "/images/" + name + "-";
  return (
    <img
      loading={main ? "eager" : "lazy"}
      fetchPriority={main ? "high" : "auto"}
      src={path + "1200.webp"}
      srcSet={[640, 1200, 1920]
        .map((w) => path + w + ".webp " + w + "w")
        .join(",")}
      sizes={sizes}
      alt={alt}
    />
  );
}
export function Arrows({
  move,
  label,
}: {
  move: (d: number) => void;
  label: string;
}) {
  return (
    <div className="arrows">
      {[-1, 1].map((d) => (
        <button
          type="button"
          key={d}
          aria-label={label + (d < 0 ? " – wstecz" : " – dalej")}
          onClick={() => move(d)}
        >
          {d < 0 ? <ArrowLeft /> : <ArrowRight />}
        </button>
      ))}
    </div>
  );
}
export function useSwipe(move: (d: number) => void) {
  const start = useRef([0, 0]);
  return {
    onTouchStart: (e: TouchEvent) => {
      start.current = [e.touches[0].clientX, e.touches[0].clientY];
    },
    onTouchEnd: (e: TouchEvent) => {
      const t = e.changedTouches[0],
        dx = start.current[0] - t.clientX;
      if (Math.abs(dx) > Math.max(45, Math.abs(start.current[1] - t.clientY)))
        move(Math.sign(dx));
    },
  };
}
export type RequestQuote = (service: string, message?: string) => void;
export function Heading({
  label,
  children,
}: {
  label: string;
  children: ReactNode;
}) {
  return (
    <>
      <div className="tag">{label}</div>
      <h2>{children}</h2>
    </>
  );
}
