import "./ProcessSection.css";

const steps = [
  {
    index: "01",
    title: "Istraživanje",
    text: "Svaki uspješan projekat počinje razumijevanjem vašeg biznisa, publike i ciljeva. Prepoznajemo prilike, definišemo strategiju i kreiramo jasnu mapu puta prije nego što dizajniramo prvi piksel.",
    image: "images/strategic-thinking-standing-out-from-crowd-illustration.png",
    alt: "Ilustracija osobe koja posmatra pravac kroz teleskop dok se izdvaja iz poslovne grupe, kao simbol strategije i vizije.",
  },
  {
    index: "02",
    title: "Dizajn",
    text: "Kreiramo elegantna korisnička iskustva i skalabilne dizajn sisteme koji balansiraju estetiku, upotrebljivost i konverziju. Svaka interakcija ima svrhu.",
    image: "images/blade-runner-2049-mobile-app-ui-design-awards-screen.png",
    alt: "Mockup mobilnog UI dizajna sa dva ekrana aplikacije na crvenoj pozadini.",
  },
  {
    index: "03",
    title: "Development",
    text: "Moderna frontend arhitektura, performantni kod, responzivni layouti i čiste inženjerske prakse osiguravaju da svaki proizvod bude dugoročno održiv.",
    image:
      "/images/businessman-breaking-through-red-wall-innovation-concept.png",
    alt: "Ilustracija osobe koja prolazi kroz otvor u velikom zidu, kao simbol probijanja prepreka i inovacije.",
  },
  {
    index: "04",
    title: "Lansiranje",
    text: "Nakon detaljnog testiranja deployujemo, optimizujemo i pratimo projekat, kako bi sve radilo stabilno dok vaš tim dobija kompletan handoff.",
    image:
      "/images/inspired-by-the-fear-of-being-average-motivational-quote.png",
    alt: "Motivacioni poster sa snažnom tipografijom na tamnoj teksturisanoj pozadini.",
  },
];

export default function ProcessSection() {
  return (
    <section className="process-section" id="process">
      <div className="shell">
        <div className="process-header">
          <span>Naš proces</span>

          <h2>
            Jednostavan workflow izgrađen oko strategije, kreativnosti i
            precizne realizacije.
          </h2>

          <p>
            Svaki projekat prati provjeren okvir rada, uz jasnoću, brzinu i
            odlične rezultate od prvog sastanka do lansiranja.
          </p>
        </div>

        <div className="process-list">
          {steps.map((step) => (
            <article className="process-item" key={step.index}>
              <div className="process-content">
                <span className="process-number">{step.index}</span>

                <h3>{step.title}</h3>

                <p>{step.text}</p>
              </div>

              <div className="process-image">
                <img src={step.image} alt={step.alt} loading="lazy" />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
