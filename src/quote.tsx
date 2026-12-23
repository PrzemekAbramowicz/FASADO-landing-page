import { useState, type FormEvent } from "react";
import { ArrowUpRight, MapPin, Clock } from "lucide-react";
import { CTA, Heading, phone, mail, type RequestQuote } from "./ui";
import { Privacy } from "./layout";
import { rates } from "./data/rates";
import { services } from "./data/services";
const currency = new Intl.NumberFormat("pl-PL", {
  style: "currency",
  currency: "PLN",
  maximumFractionDigits: 0,
  minimumFractionDigits: 0,
});
const clamp = (v: string) =>
  Math.min(500, Math.max(50, Math.round(Number(v) || 50)));
export function PricingCalculator({ request }: { request: RequestQuote }) {
  const [size, setSize] = useState("180");
  const [choices, setChoices] = useState({
    jobs: 0,
    materials: 1,
    depth: 1,
    floors: 1,
  });
  const area = clamp(size),
    insulated = choices.jobs === 0;
  const [job, base] = rates.jobs[choices.jobs],
    [material, extra] = rates.materials[choices.materials],
    [depth, thick] = rates.depth[choices.depth],
    [floors, factor] = rates.floors[choices.floors];
  const price = (base + (insulated ? extra + thick : 0)) * factor;
  const range = [1 - rates.margin, 1 + rates.margin].map((v) =>
    Math.round(price * v),
  );
  const total = range.map((v) => currency.format(v * area)).join(" – ");
  const summary = [
    job,
    area + " m²",
    ...(insulated ? [material, depth] : []),
    "Kondygnacje — " + floors.toLowerCase(),
  ];
  function field(key: keyof typeof choices, title: string) {
    return (
      <label>
        {title}
        <select
          value={choices[key]}
          onChange={(e) =>
            setChoices({ ...choices, [key]: Number(e.target.value) })
          }
        >
          {rates[key].map(([label], i) => (
            <option value={i} key={label}>
              {label}
            </option>
          ))}
        </select>
      </label>
    );
  }
  return (
    <section id="wycena" className="white pad">
      <div className="wrap">
        <Heading label="Kalkulator wyceny">
          Ile będzie kosztować Twoja elewacja?
        </Heading>
        <div className="split">
          <div className="fields">
            <label className="size">
              Powierzchnia elewacji{" "}
              <span>
                <input
                  type="number"
                  min="50"
                  max="500"
                  inputMode="numeric"
                  value={size}
                  onChange={(e) => setSize(e.target.value)}
                  onBlur={() => setSize(String(area))}
                />{" "}
                m²
              </span>
            </label>
            <input
              aria-label="Powierzchnia w m²"
              type="range"
              min="50"
              max="500"
              value={area}
              onChange={(e) => setSize(e.target.value)}
            />
            <small>
              50 m²<span>500 m²</span>
            </small>
            {field("jobs", "Rodzaj usługi")}
            {insulated && (
              <div>
                {field("materials", "Materiał")}
                {field("depth", "Grubość izolacji")}
              </div>
            )}
            {field("floors", "Liczba kondygnacji")}
          </div>
          <aside className="dark">
            <div className="tag">Stawki demonstracyjne</div>
            <output>
              <strong key={total}>{total}</strong>
              {range.join(" – ")} zł/m²
            </output>
            <p>{summary.join(" · ")}</p>
            <CTA
              href="#kontakt"
              action={() =>
                request(
                  job,
                  "Proszę o dokładną wycenę prac. " +
                    summary.join(", ") +
                    ". Orientacyjny koszt z kalkulatora wynosi " +
                    total +
                    ".",
                )
              }
            >
              Poproś o dokładną wycenę
            </CTA>
            <small>
              Kalkulacja ma charakter orientacyjny. Ostateczny koszt ustalamy po
              oględzinach budynku i uzgodnieniu zakresu prac.
            </small>
          </aside>
        </div>
      </div>
    </section>
  );
}
export type Inquiry = { service: string; message: string };
const inputs = [
  ["name", "Imię", "text", "given-name"],
  ["phone", "Numer telefonu", "tel", "tel"],
  ["email", "Adres e-mail", "email", "email"],
  ["city", "Miejscowość", "text", "address-level2"],
];
export function Contact({
  inquiry,
  change,
}: {
  inquiry: Inquiry;
  change: (v: Inquiry) => void;
}) {
  const [errors, setErrors] = useState<Record<string, string>>({}),
    [status, setStatus] = useState("idle");
  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget,
      issues: Record<string, string> = {};
    for (const el of Array.from(form.elements)) {
      if (!(
        el instanceof HTMLInputElement ||
        el instanceof HTMLTextAreaElement ||
        el instanceof HTMLSelectElement
      ))
        continue;
      if (el instanceof HTMLInputElement && el.type === "checkbox") {
        if (!el.checked)
          issues[el.name] = "Potwierdź zapoznanie się z polityką prywatności.";
        continue;
      }
      if (!el.value.trim()) issues[el.name] = "Uzupełnij to pole.";
      else if (
        el.type === "tel" &&
        !/^\+?\d{9,15}$/.test(el.value.replace(/[\s()-]/g, ""))
      )
        issues.phone = "Podaj od 9 do 15 cyfr.";
      else if (
        el.type === "email" &&
        !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(el.value)
      )
        issues.email = "Podaj poprawny adres e-mail.";
    }
    setErrors(issues);
    if (Object.keys(issues).length) {
      (form.elements.namedItem(Object.keys(issues)[0]) as HTMLElement).focus();
      return;
    }
    setStatus("busy");
    setTimeout(() => {
      setStatus("done");
      form.reset();
      change({ message: "", service: "" });
    }, 700);
  }
  function attrs(name: string) {
    return {
      name,
      required: true,
      "aria-invalid": !!errors[name],
      "aria-describedby": errors[name] ? name + "-err" : undefined,
    };
  }
  function error(name: string) {
    return (
      errors[name] && (
        <small className="error" id={name + "-err"}>
          {errors[name]}
        </small>
      )
    );
  }
  return (
    <section className="dark pad" id="kontakt">
      <div className="wrap split">
        <div>
          <Heading label="Kontakt">Porozmawiajmy o Twoim domu.</Heading>
          <p>
            Opowiedz nam, co planujesz i na jakim etapie są prace. Jeśli znasz
            przybliżony metraż ścian, podaj go w wiadomości.
          </p>
          <address>
            {phone}
            {mail}
            <span>
              <MapPin /> Warszawa i woj. mazowieckie
            </span>
            <span>
              <Clock /> Pon.–pt. 8:00–17:00
            </span>
          </address>
        </div>
        <form
          autoComplete="off"
          noValidate
          onSubmit={submit}
          onInput={(e) => {
            setStatus("idle");
            setErrors({ ...errors, [(e.target as HTMLInputElement).name]: "" });
          }}
        >
          <fieldset disabled={status === "busy"}>
            <div className="formgrid">
              {inputs.map(([name, label, type, auto]) => (
                <label key={name}>
                  {label}
                  <input type={type} autoComplete={auto} {...attrs(name)} />
                  {error(name)}
                </label>
              ))}
            </div>
            <label>
              Rodzaj usługi
              <select
                {...attrs("service")}
                value={inquiry.service}
                onChange={(e) =>
                  change({ ...inquiry, service: e.target.value })
                }
              >
                <option value="">Wybierz usługę</option>
                {Array.from(
                  new Set([
                    ...services.map((s) => s[0]),
                    ...rates.jobs.map((r) => r[0]),
                  ]),
                ).map((s) => (
                  <option key={s}>{s}</option>
                ))}
              </select>
              {error("service")}
            </label>
            <label>
              Wiadomość
              <textarea
                {...attrs("message")}
                rows={4}
                value={inquiry.message}
                onChange={(e) =>
                  change({ ...inquiry, message: e.target.value })
                }
              />
              {error("message")}
            </label>
            <label className="check">
              <input type="checkbox" {...attrs("policyCheck")} />
              Zapoznałem się z polityką prywatności.
            </label>
            {error("policyCheck")}
            <Privacy />
            <button type="submit" className="cta">
              {status === "busy" ? "Sprawdzanie…" : "Wyślij zapytanie"}
              <ArrowUpRight />
            </button>
          </fieldset>
          <div role="status">
            {status === "done"
              ? "Tryb demonstracyjny. Formularz wypełniono poprawnie. Wiadomość nie została wysłana, a dane nie zostały zapisane."
              : "Formularz demonstracyjny. Użyj przykładowych danych."}
          </div>
        </form>
      </div>
    </section>
  );
}
