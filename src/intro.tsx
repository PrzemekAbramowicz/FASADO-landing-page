import { useState } from "react";
import {
  MapPin,
  ArrowDownRight,
  Layers,
  Users,
  ClipboardCheck,
  ShieldCheck,
} from "lucide-react";
import { projects } from "./data/projects";
import { num, Photo, CTA, Arrows, useSwipe, Heading } from "./ui";
export function Hero() {
  const [index, set] = useState(0),
    move = (d: number) => set((i) => (i + 3 + d) % 3);
  return (
    <section className="hero" aria-label="FASADO">
      <div className="copy">
        <div className="tag">
          Elewacje i termomodernizacja <span>/</span> Mazowieckie
        </div>
        <h1>
          {["Solidna", "elewacja.", "Komfort", "na lata."].map((line) => (
            <span key={line}>
              <b>{line} </b>
            </span>
          ))}
        </h1>
        <p>
          Ocieplamy i wykańczamy domy na terenie Warszawy i okolic. Od
          pierwszych pomiarów po ostatnią warstwę tynku.
        </p>
        <div className="actions">
          <CTA>Wyceń swoją elewację</CTA>
          <a className="link" href="#realizacje">
            Zobacz realizacje <ArrowDownRight />
          </a>
        </div>
      </div>
      <div className="stage" {...useSwipe(move)}>
        {projects.slice(0, 3).map((p, i) => (
          <div
            className={"slide " + (i === index ? "active" : "")}
            aria-hidden={i !== index}
            key={p.image}
          >
            <Photo
              name={p.image}
              alt={p.alt}
              main={i === 0}
              sizes="(max-width:760px) 100vw, 57vw"
            />
          </div>
        ))}
        <div className="controls">
          <div className="count">
            {num(index)} <span>/ 03</span>
          </div>
          <div className="track">
            <i style={{ width: ((index + 1) * 100) / 3 + "%" }} />
          </div>
          <div className="place" aria-live="polite">
            <MapPin />
            {projects[index].city}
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
        <Heading label="01 / O nas">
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
