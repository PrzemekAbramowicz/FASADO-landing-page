# FASADO

Polskojęzyczny projekt portfolio Przemysława Abramowicza. Fikcyjna firma, dane, przykładowe realizacje, opinie i ceny. Strona ma ustawione noindex. Formularz działa lokalnie w pamięci React, bez API, zapisu i wysyłania danych. Do testów używaj fikcyjnych danych. Odnośniki tel i mailto otwierają aplikacje systemowe.

## Uruchomienie

Użyj Node.js 24 i npm. W katalogu projektu wykonaj kolejno `npm ci` oraz `npm run dev`. Otwórz adres podany przez Vite, domyślnie http://127.0.0.1:5173.

- `npm run build` sprawdza TypeScript i tworzy katalog dist.
- `npm run preview` udostępnia lokalny podgląd po zbudowaniu projektu.

## Vercel

Zaimportuj repozytorium jako projekt Vite. Użyj katalogu głównego, polecenia `npm run build` i katalogu wynikowego `dist`. Do obsługi formularza nie są potrzebne żadne klucze ani funkcje serwerowe.

Na Vercel adres obrazu Open Graph korzysta z domeny produkcyjnej udostępnionej przy budowaniu projektu. Przy własnej domenie można podać zmienną środowiskową `SITE_URL` z pełnym adresem HTTPS witryny. Bez zmiennych adres obrazu pozostaje względny.

## Edycja

- Treści usług, realizacji, FAQ i opinii znajdują się w osobnych plikach w `src/data`.
- W `src/data/rates.ts` zmienisz stawki, dopłaty, mnożniki kondygnacji i margines kalkulacji. Pierwsza usługa w tabeli uwzględnia materiał i grubość. Kalkulator zaokrągla oba krańce przedziału zł/m² przed przemnożeniem przez powierzchnię.
- Komponenty React w `src` są pogrupowane według sekcji. Animacjami sterują GSAP, ScrollTrigger i SplitText w `motion.ts`. Po włączeniu ograniczenia ruchu w systemie treść jest od razu widoczna.
- Paleta, typografia i odstępy znajdują się w `src/_base.scss`. Plik `src/_hero.scss` odpowiada za otwarcie strony i interaktywne oznaczenia materiałów. Ich współrzędne w `src/intro.tsx` podano w procentach pełnego kadru. Pozostałe układy i reguły responsywne znajdują się w `_sections.scss` i `_mobile.scss`.
- Lokalne fonty Manrope i IBM Plex Mono są dostarczane przez Fontsource. Zdjęcia w `public/images` mają warianty 640, 1200 i 1920 px. Autorów i licencję opisuje [IMAGE_CREDITS.md](IMAGE_CREDITS.md).
- Zamiast nieudokumentowanego porównania przed i po zastosowano interaktywny schemat ETICS. Grubości warstw na ilustracji są poglądowe.
