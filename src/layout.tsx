import { useEffect, useState, useRef } from "react";
import { ArrowUp, Menu, Phone, X } from "lucide-react";
import { logo, CTA, phone, mail } from "./ui";
import { services } from "./data/services";
const links = [
  ["o-nas", "O nas"],
  ["uslugi", "Usługi"],
  ["realizacje", "Realizacje"],
  ["proces", "Jak pracujemy"],
  ["faq", "FAQ"],
];
function Navigation() {
  return (
    <nav>
      {links.map(([id, text]) => (
        <a key={id} href={"#" + id}>
          {text}
        </a>
      ))}
    </nav>
  );
}
function MobileMenu() {
  const ref = useRef<HTMLDialogElement>(null);
  return (
    <>
      <button
        className="hamburger"
        aria-label="Otwórz menu"
        onClick={() => ref.current?.showModal()}
      >
        <Menu />
      </button>
      <dialog
        className="menu"
        aria-label="Menu"
        ref={ref}
        onClick={(e) => {
          if ((e.target as Element).closest("a,button")) ref.current?.close();
        }}
      >
        <div>
          {logo}
          <button aria-label="Zamknij menu">
            <X />
          </button>
        </div>
        <Navigation />
        {phone}
        <CTA />
      </dialog>
    </>
  );
}
export function Header() {
  const [small, setSmall] = useState(false),
    [bar, setBar] = useState(false);
  useEffect(() => {
    const update = () => {
      setSmall(scrollY > 35);
      setBar(
        document.querySelector(".hero")!.getBoundingClientRect().bottom <= 68 &&
          document.querySelector("#kontakt")!.getBoundingClientRect().top >
            innerHeight,
      );
    };
    update();
    window.addEventListener("scroll", update);
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);
  return (
    <>
      <header className={small ? "small" : ""}>
        <div className="wrap">
          {logo}
          <Navigation />
          <div className="actions">
            {phone}
            <CTA />
            <MobileMenu />
          </div>
        </div>
      </header>
      {bar && (
        <div className="bar">
          <a href="tel:+48500000000">
            <Phone size={17} />
            Zadzwoń
          </a>
          <CTA />
        </div>
      )}
    </>
  );
}
export function Privacy() {
  return (
    <>
      <button
        type="button"
        className="privacy"
        onClick={() =>
          document.querySelector<HTMLDialogElement>("#policy")?.showModal()
        }
      >
        Polityka prywatności
      </button>
    </>
  );
}
export function Footer() {
  return (
    <footer className="wrap">
      <div className="foot">
        <div>
          {logo}
          <p>Elewacje i ocieplenia domów jednorodzinnych na Mazowszu.</p>
        </div>
        <Navigation />
        <div>
          {services.map(([name], i) => (
            <a key={name} href={"#usluga-" + (i + 1)}>
              {name}
            </a>
          ))}
        </div>
        <div>
          {phone}
          {mail}
          <a href="#kontakt">Formularz kontaktowy</a>
          <Privacy />
        </div>
        <a className="up" href="#start" aria-label="Powrót na górę">
          <ArrowUp />
        </a>
      </div>
      <small>
        Marka, realizacje, opinie oraz dane firmy są przykładowe. Fotografie
        pochodzą z banku zdjęć Unsplash.
      </small>
      <div className="credit">
        Projekt demonstracyjny • Design &amp; Development by{" "}
        <a href="https://abramowicz.dev">Przemysław Abramowicz</a>
      </div>
      <dialog id="policy" aria-label="Polityka prywatności">
        <form method="dialog">
          <button aria-label="Zamknij">
            <X />
          </button>
        </form>
        <h3>Polityka prywatności</h3>
        <p>
          To projekt demonstracyjny. Formularz sprawdza poprawność danych w
          przeglądarce. Nie wysyła ich do firmy ani nie zapisuje w bazie danych.
          Do testów użyj fikcyjnych danych.
        </p>
        <p>
          Strona nie korzysta z analityki ani reklam. Dostawca hostingu może
          przetwarzać dane techniczne połączenia w celu wyświetlenia strony.
        </p>
      </dialog>
    </footer>
  );
}
