"use client";

import "./Contact.css";

const NIKKORA_CONTACT = {
  email: "ipdeveloper2001@gmail.com",
  phoneDisplay: "+387 66 043 000",
  phoneDigits: "38766043000",
};

const CONTACT_CHANNELS = [
  {
    id: "whatsapp",
    label: "WhatsApp",
    value: NIKKORA_CONTACT.phoneDisplay,
    href: `https://wa.me/${NIKKORA_CONTACT.phoneDigits}?text=${encodeURIComponent(
      "Zdravo, zanima me izrada projekta.",
    )}`,
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
      >
        <path
          d="M4 20l1.3-4A8 8 0 1112 20a7.9 7.9 0 01-4-1.1L4 20z"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path d="M9 10.5c0 3 2.5 5.5 5.5 5.5" strokeLinecap="round" />
        <path d="M9 10.5c-.5-1 0-2 .5-2.5" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    id: "viber",
    label: "Viber",
    value: NIKKORA_CONTACT.phoneDisplay,
    href: `viber://chat?number=%2B${NIKKORA_CONTACT.phoneDigits}`,
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
      >
        <path d="M6.5 10.5a7 7 0 0111.8-5" strokeLinecap="round" />
        <path d="M17 10a5 5 0 00-5-5" strokeLinecap="round" />
        <path
          d="M4 15.5V9a5 5 0 015-5h6a5 5 0 015 5v3a5 5 0 01-5 5H9l-4 3v-3.5z"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    id: "email",
    label: "Email",
    value: NIKKORA_CONTACT.email,
    href: `mailto:${NIKKORA_CONTACT.email}?subject=${encodeURIComponent(
      "Upit za projekat - Nikkora",
    )}`,
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
      >
        <rect x="2.75" y="5.5" width="18.5" height="13" rx="2" />
        <path
          d="M3.5 7l8.5 6 8.5-6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
];

function Contact() {
  return (
    <section
      className="contact-wrapper"
      id="contact"
      aria-labelledby="contact-title"
    >
      <div className="contact-container">
        <header className="contact-header">
          <h2 className="contact-heading" id="contact-title">
            Hajde da napravimo nešto sjajno
          </h2>
          <p className="contact-subheading">
            Izaberite kanal koji vam najviše odgovara i javićemo se odmah.
          </p>
        </header>

        <div className="contact-grid">
          {CONTACT_CHANNELS.map((channel) => (
            <a
              key={channel.id}
              className={`contact-card contact-card-${channel.id}`}
              href={channel.href}
              target={channel.id === "email" ? undefined : "_blank"}
              rel={channel.id === "email" ? undefined : "noopener noreferrer"}
              title={channel.value}
              aria-label={`${channel.label}: ${channel.value}`}
            >
              <span className="contact-card-icon" aria-hidden="true">
                {channel.icon}
              </span>
              <span className="contact-card-label">{channel.label}</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Contact;
