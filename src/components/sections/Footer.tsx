"use client";

import React, { useState, useCallback, useEffect, useRef } from "react";
import { gsap } from "gsap";
import "./Footer.css";

interface StatItem {
  value: string;
  label: string;
}

const stats: StatItem[] = [
  { value: "68+", label: "Završeni projekti" },
  { value: "30×", label: "Prosječan ROI" },
  { value: "250%", label: "Prosječan rast organskog saobraćaja" },
];

const servicesLinks = [
  "UX/UI dizajn",
  "Razvoj web sajtova",
  "Backend aplikacije",
  "SEO optimizacija",
];

const companyLinks = ["O nama", "Projekti", "Proces", "Kontakt"];

const connectLinks = [
  { label: "GitHub", href: "#" },
  { label: "LinkedIn", href: "#" },
  { label: "Instagram", href: "#" },
  { label: "Email", href: "mailto:ipdeveloper2001@gmail.com" },
];

type ModalType = "privacy" | "terms" | "cookies" | null;

interface ModalContent {
  title: string;
  subtitle: string;
  sections: {
    title: string;
    content: string;
  }[];
}

const privacyContent: ModalContent = {
  title: "Politika privatnosti",
  subtitle: "Zadnje ažuriranje: Januar 2026.",
  sections: [
    {
      title: "1. Koje podatke prikupljamo",
      content:
        "Prikupljamo podatke koje nam direktno dostavite putem kontakt forme, uključujući ime, email adresu, broj telefona i detalje projekta. Također automatski prikupljamo određene tehničke podatke prilikom posjete našoj web stranici, poput IP adrese, tipa preglednika i pregledanih stranica.",
    },
    {
      title: "2. Kako koristimo vaše podatke",
      content:
        "Prikupljene podatke koristimo za odgovaranje na vaše upite, pružanje naših usluga, unapređenje web stranice i komunikaciju o vašim projektima. Ne prodajemo, ne trgujemo i ne iznajmljujemo vaše lične podatke trećim licima.",
    },
    {
      title: "3. Čuvanje i sigurnost podataka",
      content:
        "Vaši podaci se čuvaju sigurno, uz primjenu odgovarajućih tehničkih i organizacionih mjera zaštite od neovlaštenog pristupa, izmjene, otkrivanja ili uništenja. Podatke čuvamo samo onoliko dugo koliko je potrebno za svrhu za koju su prikupljeni.",
    },
    {
      title: "4. Kolačići",
      content:
        "Naša web stranica koristi kolačiće za poboljšanje korisničkog iskustva. Možete onemogućiti kolačiće u podešavanjima preglednika, ali to može uticati na određene funkcionalnosti stranice.",
    },
    {
      title: "5. Usluge trećih strana",
      content:
        "Možemo koristiti usluge trećih strana za analitiku i praćenje performansi. Ove usluge mogu prikupljati anonimne podatke o korištenju. Ne dijelimo lično identifikacione podatke sa ovim servisima.",
    },
    {
      title: "6. Vaša prava",
      content:
        "Imate pravo pristupa, ispravke i brisanja vaših ličnih podataka u svakom trenutku. Za ostvarivanje ovih prava, kontaktirajte nas na ipdeveloper2001@gmail.com ili na broj +38766043000.",
    },
    {
      title: "7. Izmjene politike",
      content:
        "Ovu politiku privatnosti možemo ažurirati s vremena na vrijeme. Sve izmjene će biti objavljene na ovoj stranici sa ažuriranim datumom revizije. Preporučujemo da povremeno pregledate ovu politiku.",
    },
    {
      title: "8. Kontakt",
      content:
        "Za sva pitanja o ovoj politici privatnosti ili našim praksama obrade podataka, kontaktirajte nas na ipdeveloper2001@gmail.com ili pozovite +38766043000.",
    },
  ],
};

const termsContent: ModalContent = {
  title: "Uslovi korištenja",
  subtitle: "Zadnje ažuriranje: Januar 2026.",
  sections: [
    {
      title: "1. Prihvatanje uslova",
      content:
        "Pristupanjem i korištenjem Nikkora web stranice i usluga, slažete se sa ovim Uslovima korištenja. Ako se ne slažete sa bilo kojim dijelom ovih uslova, molimo vas da ne koristite naše usluge.",
    },
    {
      title: "2. Opis usluga",
      content:
        "Nikkora pruža usluge UX/UI dizajna, web developmenta, backend developmenta, SEO optimizacije i povezanih digitalnih usluga. Specifičan obim, vremenski okvir i isporuke za svaki projekat bit će definisani posebnim projektnim ugovorom.",
    },
    {
      title: "3. Intelektualno vlasništvo",
      content:
        "Nakon pune uplate, svi deliverables kreirani specifično za vaš projekat postaju vaše intelektualno vlasništvo. Nikkora zadržava pravo prikazivanja završenih projekata u portfoliju, osim ako nije drugačije dogovoreno u pisanom obliku.",
    },
    {
      title: "4. Uslovi plaćanja",
      content:
        "Uslovi plaćanja su navedeni u pojedinačnim projektnim ugovorima. Obično zahtijevamo 50% depozita prije početka rada i preostalih 50% po završetku projekta. Sve cijene su u EUR-ima, osim ako nije drugačije navedeno.",
    },
    {
      title: "5. Vremenski rok",
      content:
        "Rokovi projekta su procjene zasnovane na dogovorenom obimu posla. Kašnjenja uzrokovana od strane klijenta (poput kasne dostave sadržaja ili povratnih informacija) mogu produžiti vremenski okvir.",
    },
    {
      title: "6. Revizije",
      content:
        "Svaki projekat uključuje određen broj revizija kako je navedeno u projektnom ugovoru. Dodatne revizije izvan ovog obima mogu izazvati dodatne troškove.",
    },
    {
      title: "7. Otkazivanje i povrat sredstava",
      content:
        "Obje strane mogu otkazati projekat pisanim putem. Depozit se ne vraća ako je posao već započeo. Ako Nikkora otkaže zbog nepredviđenih okolnosti, izvršit će se proporcionalni povrat za nedovršeni posao.",
    },
    {
      title: "8. Ograničenje odgovornosti",
      content:
        "Nikkora neće biti odgovorna za indirektne, slučajne ili posljedične štete nastale korištenjem naših usluga. Naša ukupna odgovornost ograničena je na iznos plaćen za konkretnu uslugu.",
    },
    {
      title: "9. Povjerljivost",
      content:
        "Sve informacije o klijentima i detalji projekta tretiraju se kao povjerljivi. Nećemo otkrivati vaše vlasničke informacije trećim licima bez vašeg pristanka, osim kada je to zakonski obavezno.",
    },
  ],
};

const cookiesContent: ModalContent = {
  title: "Politika kolačića",
  subtitle: "Zadnje ažuriranje: Januar 2026.",
  sections: [
    {
      title: "1. Šta su kolačići",
      content:
        "Kolačići su male tekstualne datoteke koje se pohranjuju na vaš uređaj prilikom posjete web stranici. Koriste se za pamćenje vaših preferenci, poboljšanje korisničkog iskustva i prikupljanje analitičkih podataka.",
    },
    {
      title: "2. Koje kolačiće koristimo",
      content:
        "Koristimo esencijalne kolačiće neophodne za funkcionisanje stranice, analitičke kolačiće za praćenje performansi i funkcionalne kolačiće za pamćenje vaših podešavanja. Ne koristimo kolačiće za ciljano oglašavanje.",
    },
    {
      title: "3. Kako kontrolisati kolačiće",
      content:
        "Većinu kolačića možete kontrolisati i obrisati putem podešavanja vašeg preglednika. Imajte na umu da onemogućavanje kolačića može uticati na funkcionalnost određenih dijelova naše web stranice.",
    },
    {
      title: "4. Trajanje kolačića",
      content:
        "Neki kolačići (sesijski) se brišu kada zatvorite preglednik, dok drugi (perzistentni) ostaju na vašem uređaju određeni vremenski period ili dok ih ručno ne obrišete.",
    },
  ],
};

const modalMap: Record<Exclude<ModalType, null>, ModalContent> = {
  privacy: privacyContent,
  terms: termsContent,
  cookies: cookiesContent,
};

function Footer() {
  const currentYear = new Date().getFullYear();
  const [activeModal, setActiveModal] = useState<ModalType>(null);
  const footerRef = useRef<HTMLElement | null>(null);
  const modalRef = useRef<HTMLDivElement | null>(null);
  const crosshairRef = useRef<HTMLDivElement | null>(null);
  const lineHorizontalRef = useRef<HTMLDivElement | null>(null);
  const lineVerticalRef = useRef<HTMLDivElement | null>(null);
  const filterXRef = useRef<SVGFETurbulenceElement | null>(null);
  const filterYRef = useRef<SVGFETurbulenceElement | null>(null);
  const mouseRef = useRef({ x: 0, y: 0 });

  const openModal = useCallback((type: ModalType) => {
    setActiveModal(type);
    document.body.classList.add("modal-open");
  }, []);

  const closeModal = useCallback(() => {
    setActiveModal(null);
    document.body.classList.remove("modal-open");
  }, []);

  const handleOverlayClick = useCallback(
    (e: React.MouseEvent) => {
      if (e.target === e.currentTarget) {
        closeModal();
      }
    },
    [closeModal],
  );

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && activeModal) {
        closeModal();
      }
    };

    if (activeModal) {
      document.addEventListener("keydown", handleKeyDown);
    }

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.classList.remove("modal-open");
    };
  }, [activeModal, closeModal]);

  useEffect(() => {
    if (activeModal && modalRef.current) {
      // focus modal for accessibility
      modalRef.current.focus();
    }
  }, [activeModal]);

  const handleLegalClick = (type: ModalType) => (e: React.MouseEvent) => {
    e.preventDefault();
    openModal(type);
  };

  const modalContent = activeModal ? modalMap[activeModal] : null;

  const legalLinks = [
    { label: "Politika privatnosti", type: "privacy" as const },
    { label: "Uslovi korištenja", type: "terms" as const },
    { label: "Politika kolačića", type: "cookies" as const },
  ];

  useEffect(() => {
    const footerEl = footerRef.current;
    const lineHorizontalEl = lineHorizontalRef.current;
    const lineVerticalEl = lineVerticalRef.current;
    const filterXEl = filterXRef.current;
    const filterYEl = filterYRef.current;

    if (!footerEl || !lineHorizontalEl || !lineVerticalEl) {
      return;
    }

    const handleMouseMove = (event: MouseEvent) => {
      const bounds = footerEl.getBoundingClientRect();
      mouseRef.current = {
        x: event.clientX - bounds.left,
        y: event.clientY - bounds.top,
      };

      if (
        event.clientX < bounds.left ||
        event.clientX > bounds.right ||
        event.clientY < bounds.top ||
        event.clientY > bounds.bottom
      ) {
        gsap.to([lineHorizontalEl, lineVerticalEl], {
          opacity: 0,
          duration: 0.2,
        });
        return;
      }

      gsap.to([lineHorizontalEl, lineVerticalEl], {
        opacity: 1,
        duration: 0.2,
      });
    };

    const handleMouseEnterLink = () => {
      if (!filterXEl || !filterYEl) return;

      const tl = gsap.timeline({ paused: true });
      tl.to(
        { turbulence: 1 },
        {
          duration: 0.3,
          ease: "power1.out",
          turbulence: 0,
          onUpdate: () => {
            const value = tl.targets()[0].turbulence.toString();
            filterXEl.setAttribute("baseFrequency", value);
            filterYEl.setAttribute("baseFrequency", value);
          },
        },
      );
      tl.restart();
    };

    const handleMouseLeaveLink = () => {
      gsap.to([lineHorizontalEl, lineVerticalEl], {
        opacity: 0.35,
        duration: 0.2,
      });
    };

    const render = () => {
      const { x, y } = mouseRef.current;
      gsap.set(lineVerticalEl, { x });
      gsap.set(lineHorizontalEl, { y });
      requestAnimationFrame(render);
    };

    const links = footerEl.querySelectorAll("a, button");
    links.forEach((link) => {
      link.addEventListener("mouseenter", handleMouseEnterLink);
      link.addEventListener("mouseleave", handleMouseLeaveLink);
    });

    footerEl.addEventListener("mousemove", handleMouseMove);
    render();

    return () => {
      footerEl.removeEventListener("mousemove", handleMouseMove);
      links.forEach((link) => {
        link.removeEventListener("mouseenter", handleMouseEnterLink);
        link.removeEventListener("mouseleave", handleMouseLeaveLink);
      });
    };
  }, []);

  return (
    <>
      <footer ref={footerRef} className="footer" id="footer">
        <div
          ref={crosshairRef}
          className="footer__crosshair"
          aria-hidden="true"
        >
          <svg
            className="footer__crosshair-svg"
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
          >
            <defs>
              <filter id="footer-noise-x">
                <feTurbulence
                  ref={filterXRef}
                  type="fractalNoise"
                  baseFrequency="0.000001"
                  numOctaves="1"
                />
                <feDisplacementMap in="SourceGraphic" scale="40" />
              </filter>
              <filter id="footer-noise-y">
                <feTurbulence
                  ref={filterYRef}
                  type="fractalNoise"
                  baseFrequency="0.000001"
                  numOctaves="1"
                />
                <feDisplacementMap in="SourceGraphic" scale="40" />
              </filter>
            </defs>
          </svg>
          <div
            ref={lineHorizontalRef}
            className="footer__crosshair-line footer__crosshair-line--horizontal"
          />
          <div
            ref={lineVerticalRef}
            className="footer__crosshair-line footer__crosshair-line--vertical"
          />
        </div>

        <div className="footer__container">
          {/* Section 1: Statistics bar */}
          <div className="footer__stats">
            <div className="footer__stats-brand">
              <span className="footer__stats-label">Nikkora</span>
              <h2 className="footer__stats-heading">
                Razvijamo web rješenja koja donose rezultate.
              </h2>
            </div>

            {stats.map((stat) => (
              <div key={stat.label} className="footer__stats-item">
                <span className="footer__stats-number">{stat.value}</span>
                <span className="footer__stats-desc">{stat.label}</span>
              </div>
            ))}
          </div>

          {/* Section 2: Giant hero wordmark */}
          <div className="footer__hero-wrapper">
            <h2 className="footer__hero">
              Nikkora<span className="footer__hero-tm">™</span>
            </h2>
          </div>

          {/* Section 3: Nav columns + giant year */}
          <div className="footer__bottom-row">
            <nav className="footer__nav" aria-label="Footer navigation">
              <div className="footer__nav-col">
                <h3 className="footer__nav-title">Usluge</h3>
                <ul className="footer__nav-list">
                  {servicesLinks.map((link) => (
                    <li key={link}>
                      <a href="#" className="footer__nav-link">
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="footer__nav-col">
                <h3 className="footer__nav-title">Kompanija</h3>
                <ul className="footer__nav-list">
                  {companyLinks.map((link) => (
                    <li key={link}>
                      <a href="#" className="footer__nav-link">
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="footer__nav-col">
                <h3 className="footer__nav-title">Povežite se</h3>
                <ul className="footer__nav-list">
                  {connectLinks.map((link) => (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        className="footer__nav-link"
                        target={
                          link.href.startsWith("mailto") ? undefined : "_blank"
                        }
                        rel={
                          link.href.startsWith("mailto")
                            ? undefined
                            : "noopener noreferrer"
                        }
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="footer__nav-col">
                <h3 className="footer__nav-title">Pravno</h3>
                <ul className="footer__nav-list">
                  {legalLinks.map((link) => (
                    <li key={link.label}>
                      <a
                        href="#"
                        className="footer__nav-link"
                        onClick={handleLegalClick(link.type)}
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </nav>

            <div className="footer__year">
              <span className="footer__year-text">{currentYear}</span>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="footer__bottom">
            <div className="footer__bottom-left">
              <span className="footer__bottom-copy">
                &copy; {currentYear} Nikkora d.o.o. Sva prava zadržana.
              </span>
              <span className="footer__bottom-tagline">
                Usklađeno sa Zakonom o zaštiti ličnih podataka BiH (Sl. glasnik
                BiH, br. 12/25) i Agencijom za zaštitu ličnih podataka u BiH
                (AZLP BiH).
              </span>
            </div>

            <span className="footer__bottom-center">Nikkora</span>

            <span className="footer__bottom-right">
              Bosna i Hercegovina · Napravio ++hellohello
            </span>
          </div>
        </div>
      </footer>

      {/* Modal */}
      {activeModal && modalContent && (
        <div className="footer__modal-overlay" onClick={handleOverlayClick}>
          <div
            className="footer__modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="footer-modal-title"
            ref={modalRef}
            tabIndex={-1}
          >
            <button
              className="footer__modal-close"
              onClick={closeModal}
              aria-label="Zatvori"
            >
              ✕
            </button>

            <div className="footer__modal-header">
              <h2 id="footer-modal-title" className="footer__modal-title">
                {modalContent.title}
              </h2>
              <p className="footer__modal-subtitle">{modalContent.subtitle}</p>
            </div>

            <div className="footer__modal-content">
              {modalContent.sections.map((section, index) => (
                <React.Fragment key={section.title}>
                  {index > 0 && <hr className="footer__modal-divider" />}
                  <div className="footer__modal-section">
                    <h3 className="footer__modal-section-title">
                      {section.title}
                    </h3>
                    <p className="footer__modal-text">{section.content}</p>
                  </div>
                </React.Fragment>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default Footer;
