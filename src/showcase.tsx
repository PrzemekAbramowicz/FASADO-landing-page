import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, X, Plus } from "lucide-react";
import { services } from "./data/services";
import { projects } from "./data/projects";
import { faq } from "./data/faq";
import { reviews } from "./data/reviews";
import { Arrows, Heading, Photo, num, useSwipe, type RequestQuote } from "./ui";
export function Services({ request }: { request: RequestQuote }) {
  const [active, set] = useState(0);
  useEffect(() => {
    const follow = () => {
      const match = location.hash.match(/^#usluga-([1-6])$/);
      if (match) {
        set(+match[1] - 1);
        document.querySelector("#uslugi")?.scrollIntoView();
      }
    };
    follow();
    window.addEventListener("hashchange", follow);
    return () => window.removeEventListener("hashchange", follow);
  }, []);
  return (
    <section className="dark pad" id="uslugi">
      <div className="wrap">
        <Heading label="02 / Nasze usługi">
          Wszystko, czego potrzebuje Twój dom.
        </Heading>
        <div className="split">
          <div>
            {services.map(([name, desc, image, alt], i) => (
              <article
                key={name}
                id={"usluga-" + (i + 1)}
                className={i === active ? "open" : ""}
              >
                <h3>
                  <button
                    aria-expanded={active === i}
                    aria-controls={"opis-" + i}
                    onClick={() =>
                      set(
                        active === i && matchMedia("(max-width:760px)").matches
                          ? -1
                          : i,
                      )
                    }
                    onMouseEnter={() => {
                      if (
                        !document.activeElement?.matches(
                          ".fold a:focus-visible",
                        ) &&
                        matchMedia("(hover:hover) and (min-width:761px)")
                          .matches
                      )
                        set(i);
                    }}
                  >
                    <small>{num(i)}</small>
                    {name}
                    <ArrowUpRight />
                  </button>
                </h3>
                <div id={"opis-" + i} className="fold" inert={active !== i}>
                  <div>
                    <Photo name={image} alt={alt} />
                    <p>{desc}</p>
                    <a
                      className="link"
                      href="#kontakt"
                      onClick={() => request(name)}
                    >
                      Zapytaj o wycenę <ArrowUpRight />
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
          <div className="servicePhotos reveal">
            {services.map(([, , name, alt], i) => (
              <div
                className={
                  "slide " + (i === Math.max(0, active) ? "active" : "")
                }
                aria-hidden={i !== active}
                key={name}
              >
                <Photo name={name} alt={alt} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
function ProjectLightbox({
  initial,
  close,
}: {
  initial: number;
  close: () => void;
}) {
  const [index, set] = useState(initial),
    move = (d: number) =>
      set((i) => (i + projects.length + d) % projects.length),
    p = projects[index];
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    ref.current?.showModal();
  }, []);
  return (
    <dialog
      ref={ref}
      className="lightbox"
      aria-label="Galeria realizacji"
      onClose={close}
      onClick={(e) => {
        if (e.target === ref.current) ref.current.close();
      }}
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft") move(-1);
        if (e.key === "ArrowRight") move(1);
      }}
      {...useSwipe(move)}
    >
      <button
        className="exit"
        aria-label="Zamknij galerię"
        onClick={() => ref.current?.close()}
      >
        <X />
      </button>
      <div className="large" key={p.image}>
        <Photo name={p.image} alt={p.alt} sizes="95vw" />
      </div>
      <div className="caption">
        <div aria-live="polite">
          <small>
            {num(index)} / {num(projects.length - 1)} • {p.area} m² • {p.year}
          </small>
          <h3>
            {p.city} — {p.title}
          </h3>
          <p>{p.description}</p>
        </div>
        <Arrows move={move} label="Realizacja" />
      </div>
    </dialog>
  );
}
export function Projects() {
  const [index, set] = useState(-1);
  return (
    <section className="wrap pad" id="realizacje">
      <Heading label="03 / Realizacje">Efekty naszej pracy.</Heading>
      <div className="gallery">
        {projects.map((p, i) => (
          <button onClick={() => set(i)} key={p.city}>
            <span className="reveal">
              <Photo name={p.image} alt={p.alt} />
              <i>
                <ArrowUpRight />
              </i>
            </span>
            <strong>
              {p.city}
              <small>
                {p.area} m² &nbsp; / &nbsp; {p.year}
              </small>
            </strong>
            {p.title}
          </button>
        ))}
      </div>
      {index >= 0 && <ProjectLightbox initial={index} close={() => set(-1)} />}
    </section>
  );
}
export function Testimonials() {
  const [index, set] = useState(0),
    move = (d: number) => set((i) => (i + reviews.length + d) % reviews.length);
  const [review, name, city] = reviews[index];
  return (
    <section className="dark pad">
      <div className="wrap split" {...useSwipe(move)}>
        <div>
          <Heading label="Opinie">Co mówią właściciele domów?</Heading>
          <Arrows label="Opinia" move={move} />
        </div>
        <div aria-live="polite">
          <blockquote key={index}>
            „{review}”
            <cite>
              {name} / {city} <small>{num(index)} / 04</small>
            </cite>
          </blockquote>
        </div>
      </div>
    </section>
  );
}
export function FAQ() {
  const [open, set] = useState(-1);
  return (
    <section id="faq" className="wrap split pad">
      <div>
        <Heading label="FAQ">Zanim zaczniemy.</Heading>
      </div>
      <div>
        {faq.map(([q, a], i) => (
          <article key={q} className={open === i ? "open" : ""}>
            <h3>
              <button
                aria-expanded={open === i}
                aria-controls={"odp-" + i}
                onClick={() => set(open === i ? -1 : i)}
              >
                {q}
                <Plus />
              </button>
            </h3>
            <div id={"odp-" + i} className="fold" inert={open !== i}>
              <div>
                <p>{a}</p>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
