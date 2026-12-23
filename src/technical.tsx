import { useState } from "react";
import { MessagesSquare, Ruler, PaintRoller, FileCheck2 } from "lucide-react";
import { num, Heading } from "./ui";
const layers = [
  [
    "Ściana konstrukcyjna",
    "Przenosi obciążenia budynku. Przed klejeniem sprawdzamy jej równość, czystość i nośność.",
    52,
    "#b07558",
  ],
  [
    "Warstwa kleju",
    "Łączy płyty izolacji z przygotowaną ścianą. Sposób nakładania dobieramy do podłoża i systemu.",
    8,
    "#92938e",
  ],
  [
    "Materiał termoizolacyjny",
    "Płyty styropianu lub wełny ograniczają ucieczkę ciepła przez ściany. Układamy je z przesunięciem spoin.",
    46,
    "#e5dbb6",
  ],
  [
    "Warstwa zbrojona z siatką",
    "Siatka z włókna szklanego zatopiona w zaprawie rozkłada naprężenia i ogranicza ryzyko pęknięć.",
    10,
    "#b2b5b3",
  ],
  [
    "Grunt",
    "Wyrównuje chłonność podłoża i poprawia przyczepność tynku.",
    5,
    "#e5e3d8",
  ],
  [
    "Tynk elewacyjny",
    "Chroni system przed wpływem pogody i nadaje elewacji kolor oraz fakturę.",
    9,
    "#fafaf6",
  ],
] as const;
export function InsulationLayers() {
  const [current, set] = useState(2);
  return (
    <section className="diagram pad">
      <div className="wrap split">
        <div>
          <Heading label="Przekrój systemu ETICS">
            Co kryje się pod tynkiem?
          </Heading>
          <div role="group" aria-label="Wybierz warstwę">
            {layers.map(([name], i) => (
              <button
                key={i}
                aria-label={name}
                aria-pressed={i === current}
                onClick={() => set(i)}
              >
                {num(i)}
              </button>
            ))}
          </div>
          <div className="info" aria-live="polite">
            <h3>{layers[current][0]}</h3>
            <p>{layers[current][1]}</p>
          </div>
        </div>
        <svg
          viewBox="0 0 640 450"
          aria-label="Sześć warstw ocieplenia, od muru po tynk"
        >
          <defs>
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <pattern
                key={i}
                id={"material" + i}
                patternUnits="userSpaceOnUse"
                width={i === 3 ? 6 : 84}
                height={i === 3 ? 6 : 60}
              >
                {[0, 2].includes(i) ? (
                  <path
                    d="M0 0H84M0 30H84M0 0V30M42 30V60"
                    fill="none"
                    stroke="#fff"
                    strokeWidth="2"
                  />
                ) : i === 3 ? (
                  <path d="M0 0H6M0 0V6" stroke="#555" />
                ) : i === 1 ? (
                  <path
                    d="M0 0L42 60M7 0L49 60M14 0L56 60M21 0L63 60M28 0L70 60M35 0L77 60M42 0L84 60M49 0L91 60M56 0L98 60M63 0L105 60M70 0L112 60M77 0L119 60M-7 0L35 60M-14 0L28 60M-21 0L21 60M-28 0L14 60M-35 0L7 60"
                    stroke="#555"
                  />
                ) : (
                  <path
                    d="M10 10h1m17 14h1m22 13h1m10-30h1m5 43h1m-61-4h1"
                    stroke="#aaa"
                  />
                )}
              </pattern>
            ))}
          </defs>
          {layers.map(([name, , w, color], i) => (
            <g
              key={name}
              transform={
                "translate(" + (14 + i * 88) + " " + (90 + i * 20) + ")"
              }
              onClick={() => set(i)}
              className="layer"
            >
              <g>
                <path
                  d={`M0 0l132 -66 ${w} ${w / 2}v210l-132 66 -${w} -${w / 2}z`}
                  fill={color}
                  stroke="#797974"
                />
                <path d={`M0 0l${w} ${w / 2}v210L0 210z`} fill="#171c2544" />
                <path
                  d={`M0 0l132 -66 ${w} ${w / 2} -132 66z`}
                  fill="#ffffff55"
                />
                <rect
                  width="132"
                  height="210"
                  transform={`translate(${w} ${w / 2}) skewY(-26.565)`}
                  fill={"url(#material" + i + ")"}
                  stroke={i === current ? "var(--green)" : "#777"}
                  strokeWidth={current === i ? 3 : 1}
                />
                <path d="M25 205v45" stroke="#444" />
                <circle
                  cx="25"
                  cy="265"
                  r="18"
                  fill={i === current ? "var(--green)" : "var(--ink)"}
                />
                <text x="25" y="270" textAnchor="middle" fill="white">
                  {num(i)}
                </text>
              </g>
            </g>
          ))}
        </svg>
      </div>
    </section>
  );
}
const steps = [
  [
    "Kontakt i konsultacja",
    "Rozmawiamy o domu, planowanym terminie i efekcie, na którym Ci zależy.",
  ],
  [
    "Pomiary i szczegółowa wycena",
    "Mierzymy ściany, sprawdzamy podłoże i rozpisujemy koszty materiałów oraz robocizny.",
  ],
  [
    "Realizacja prac",
    "Zabezpieczamy otoczenie, montujemy rusztowania i wykonujemy uzgodniony zakres prac.",
  ],
  [
    "Odbiór i gwarancja",
    "Sprzątamy teren, wspólnie sprawdzamy detale i przekazujemy pisemną gwarancję.",
  ],
];
export function Process() {
  return (
    <section id="proces" className="wrap pad">
      <Heading label="Jak pracujemy">
        Od pierwszej rozmowy do gotowej elewacji.
      </Heading>
      <ol>
        {[MessagesSquare, Ruler, PaintRoller, FileCheck2].map((Icon, i) => (
          <li key={i}>
            <strong>
              {num(i)}
              <Icon />
            </strong>
            <h3>{steps[i][0]}</h3>
            <p>{steps[i][1]}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
