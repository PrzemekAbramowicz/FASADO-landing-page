import { useState } from "react";
import {
  MapPin,
  Calculator,
  Plus,
  ArrowDown,
  ArrowDownRight,
  Layers,
  Users,
  ClipboardCheck,
  ShieldCheck,
} from "lucide-react";
import { projects } from "./data/projects";
import { num, Photo, Arrows, useSwipe, Heading } from "./ui";
// Coordinates refer to the full photograph, before cropping.
const details = [
  [
    [32, 44, "Drewniana podbitka"],
    [61, 54, "Tynk silikonowy"],
  ],
  [
    [33, 35, "Okładzina grafitowa"],
    [52, 46, "Obramowanie okna"],
  ],
  [
    [34, 51, "Styropian grafitowy"],
    [56, 51, "Tynk drobnoziarnisty"],
  ],
] as const;

export function Hero() {
  const [index, set] = useState(0);
  const [selected, select] = useState<number | null>(null);
  function move(d: number) {
    set((i) => (i + 3 + d) % 3);
    select(null);
  }
  return (
    <section className="hero wrap" aria-label="FASADO">
      <div className="copy">
        <h1>
          <span>
            <b>Solidna elewacja. </b>
          </span>
          <span>
            <b>
              Komfort{" "}
              <em>
                na lata.
                <svg
                  viewBox="0 0 300 24"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                >
                  <path d="M4 20Q120 -1 295 9" />
                </svg>
              </em>
            </b>
          </span>
        </h1>
        <div className="summary">
          <p>
            Ocieplamy i wykańczamy domy na terenie Warszawy i okolic. Od
            pierwszych pomiarów po ostatnią warstwę tynku.
          </p>
          <div className="actions">
            <a className="cta" href="#wycena">
              <Calculator />
              Wyceń swoją elewację
            </a>
            <a className="link" href="#realizacje">
              Zobacz realizacje <ArrowDown />
            </a>
          </div>
        </div>
      </div>
      <div
        className="stage"
        {...useSwipe(move)}
        onClick={() => select(null)}
        onKeyDown={(e) => {
          if (e.key === "Escape") select(null);
        }}
      >
        {projects.slice(0, 3).map((p, i) => (
          <div
            className={"slide " + (i === index ? "active" : "")}
            aria-hidden={i !== index}
            inert={i !== index}
            key={p.image}
          >
            <div className="canvas">
              <Photo
                name={p.image}
                alt={p.alt}
                main={i === 0}
                sizes="(max-width: 760px) 140vw, (max-width: 1600px) 94vw, 1440px"
              />
              {details[i].map(([x, y, label], point) => (
                <button
                  type="button"
                  className="pin"
                  key={label}
                  aria-label={label}
                  aria-expanded={point === selected}
                  style={{ left: x + "%", top: y + "%" }}
                  onClick={(e) => {
                    e.stopPropagation();
                    select(selected === point ? null : point);
                  }}
                >
                  <Plus />
                  <span>{label}</span>
                </button>
              ))}
            </div>
          </div>
        ))}
        <div className="controls">
          <div className="place" aria-live="polite">
            <MapPin />
            {projects[index].city}
          </div>
          <div className="count">
            {num(index)}{" "}
            <div className="track">
              <i style={{ width: ((index + 1) * 100) / 3 + "%" }} />
            </div>{" "}
            03
          </div>
          <Arrows move={move} label="Zdjęcie" />
        </div>
      </div>
    </section>
  );
}
export function Statistics() {
  return (
    <div className="stats">
      <div className="wrap">
        {[
          [12, "+", "lat doświadczenia"],
          [280, "+", "wykonanych realizacji"],
          [35000, "", "m² wykonanych elewacji"],
          [5, " lat", "gwarancji na wykonane prace"],
        ].map(([value, unit, label]) => (
          <div key={label}>
            <strong>
              <span data-value={value}>{value.toLocaleString("pl-PL")}</span>
              <em>{unit}</em>
            </strong>
            <span>{label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
export function About() {
  return (
    <section className="wrap split pad" id="o-nas">
      <div className="pair">
        <div className="reveal">
          <Photo name="ekipa" alt="Pracownik przy elewacji na rusztowaniu" />
        </div>
        <div className="detail">
          <Photo name="tynk" alt="Przygotowanie masy tynkarskiej" />
        </div>
      </div>
      <div>
        <Heading label="O nas">
          Dobry efekt zaczyna się pod powierzchnią.
        </Heading>
        <p>
          Od 12 lat ocieplamy i wykańczamy domy na Mazowszu. Na pomiary
          przyjeżdża osoba, która później prowadzi prace. Dzięki temu ustalenia
          z pierwszej rozmowy trafiają prosto do ekipy.
        </p>
        <p>
          Zanim położymy tynk, sprawdzamy przyczepność podłoża, docinamy
          izolację przy oknach i wzmacniamy narożniki. Klej, siatkę i wyprawę
          dobieramy z jednego systemu.
        </p>
        <ul>
          {[Users, Layers, ClipboardCheck, ShieldCheck].map((Icon, i) => (
            <li key={i}>
              <Icon />
              {
                [
                  "Własna ekipa wykonawcza",
                  "Sprawdzone systemy ociepleń",
                  "Jasne warunki współpracy",
                  "Pisemna gwarancja",
                ][i]
              }
            </li>
          ))}
        </ul>
        <a className="link" href="#proces">
          Poznaj nasz sposób pracy <ArrowDownRight />
        </a>
      </div>
    </section>
  );
}
