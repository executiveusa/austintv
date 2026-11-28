import React, { useEffect, useState, useRef } from "react";
import {
  ArrowUpRight,
  Menu,
  X,
  Play,
  Square,
  ShoppingBag,
  MessageCircle,
  Instagram,
  Globe2,
} from "lucide-react";
const copy = {
  es: {
    title: "Austin TV — Tu cara no importa, importas tú",
    description:
      "Austin TV — una experiencia visual para explorar la música instrumental de Ciudad de México.",
    switchLanguage: "Cambiar a inglés",
    navigation: "Navegación principal",
    menu: "Menú",
    close: "Cerrar",
    location: "CIUDAD DE MÉXICO",
    motto: "TU CARA NO IMPORTA, IMPORTAS TÚ.",
    aboutHeading: ["NO ES UN ROSTRO.", "ES UN MUNDO."],
    musicHeading: ["SONIDO SIN", "FRONTERAS."],
    merchHeading: ["VISTE EL", "MUNDO."],
    fan: "Experiencia independiente de fans.",
    pads: ["I — TIERRA", "II — AGUA", "III — AIRE", "IV — LUZ"],
    audioError: "El audio no está disponible en este navegador.",
    faqNote: "Respuestas predefinidas de preguntas frecuentes.",
    faqUnknown:
      "Prueba con una pregunta sobre la banda, la música, las fechas, el laboratorio, la tienda o el archivo.",
    enter: "ENTRA EN NUESTRO MUNDO",
    subtitle:
      "Una experiencia de música instrumental desde la Ciudad de México.",
    explore: "EXPLORAR",
    about: "EL UNIVERSO",
    music: "MÚSICA",
    store: "OBJETOS",
    lab: "LABORATORIO",
    archive: "ARCHIVO",
    contact: "CONTACTO",
    manager: "PREGUNTAS FRECUENTES",
    ask: "Pregunta sobre la banda, música o tienda",
    send: "Enviar",
    coming: "Próximamente",
    storeNote:
      "La tienda se activará cuando los productos y pagos estén verificados.",
    labNote:
      "Experimenta con tonos originales de demostración. No son grabaciones de la banda.",
    archiveNote: "Los materiales descargables se publicarán con autorización.",
    aboutText:
      "Austin TV es una banda de rock instrumental originaria de la Ciudad de México. Su universo visual utiliza máscaras y personajes para enfatizar que lo importante es la persona, no su rostro.",
    musicNote:
      "Explora la discografía de la banda a través de sus canales oficiales.",
    shows: "FECHAS",
    showsNote: "Las próximas fechas se publicarán cuando estén confirmadas.",
  },
  en: {
    title: "Austin TV — Your face doesn’t matter, you matter",
    description:
      "Austin TV — a visual experience exploring instrumental music from Mexico City.",
    switchLanguage: "Switch to Spanish",
    navigation: "Main navigation",
    menu: "Menu",
    close: "Close",
    location: "MEXICO CITY",
    motto: "YOUR FACE DOESN’T MATTER, YOU MATTER.",
    aboutHeading: ["IT’S NOT A FACE.", "IT’S A WORLD."],
    musicHeading: ["SOUND WITHOUT", "BORDERS."],
    merchHeading: ["WEAR THE", "WORLD."],
    fan: "Independent fan experience.",
    pads: ["I — EARTH", "II — WATER", "III — AIR", "IV — LIGHT"],
    audioError: "Audio is unavailable in this browser.",
    faqNote: "Preset answers to frequently asked questions.",
    faqUnknown:
      "Try asking about the band, music, shows, sound lab, shop or archive.",
    enter: "ENTER OUR WORLD",
    subtitle: "An instrumental music experience from Mexico City.",
    explore: "EXPLORE",
    about: "THE UNIVERSE",
    music: "MUSIC",
    store: "OBJECTS",
    lab: "SOUND LAB",
    archive: "ARCHIVE",
    contact: "CONTACT",
    manager: "FAQ",
    ask: "Ask about the band, music or shop",
    send: "Send",
    coming: "Coming soon",
    storeNote: "The store will open when products and payments are verified.",
    labNote:
      "Experiment with original demo tones. These are not recordings by the band.",
    archiveNote: "Downloads will be published with permission.",
    aboutText:
      "Austin TV is an instrumental rock band from Mexico City. Their visual universe uses masks and characters to emphasize that the person matters more than their face.",
    musicNote: "Explore the band's discography through its official channels.",
    shows: "SHOWS",
    showsNote: "Upcoming dates will appear once confirmed.",
  },
};
// Original release years. Bandcamp also distributes later editions.
const releases = [
  {
    year: 2003,
    title: "La Última Noche Del Mundo",
    slug: "la-ltima-noche-del-mundo",
  },
  { year: 2007, title: "Fontana Bella", slug: "fontana-bella" },
  { year: 2023, title: "Rizoma", slug: "rizoma" },
];
const instagram = "https://www.instagram.com/austin_tv/";
const tones = [
  ["sine", 174.61],
  ["triangle", 220],
  ["sine", 261.63],
  ["sawtooth", 329.63],
];

function SoundLab({ t }) {
  const context = useRef(null);
  const current = useRef(null);
  const [active, setActive] = useState(null);
  const [failed, setFailed] = useState(false);

  function stop() {
    const note = current.current;
    current.current = null;
    if (!note) return;
    note.oscillator.onended = null;
    note.oscillator.stop();
    note.oscillator.disconnect();
    note.gain.disconnect();
  }

  useEffect(
    () => () => {
      stop();
      context.current?.close().catch(() => {});
      context.current = null;
    },
    [],
  );

  async function play(index) {
    const wasActive = current.current?.index === index;
    stop();
    setActive(null);
    if (wasActive) return;
    try {
      const Audio = window.AudioContext || window.webkitAudioContext;
      if (!Audio) throw new Error("Web Audio unavailable");
      const audio = (context.current ??= new Audio());
      const oscillator = audio.createOscillator();
      const gain = audio.createGain();
      const [type, frequency] = tones[index];
      const start = audio.currentTime;
      oscillator.type = type;
      oscillator.frequency.value = frequency;
      gain.gain.setValueAtTime(0, start);
      gain.gain.linearRampToValueAtTime(0.07, start + 0.08);
      gain.gain.exponentialRampToValueAtTime(0.001, start + 1.7);
      oscillator.connect(gain).connect(audio.destination);
      const note = { oscillator, gain, index };
      oscillator.onended = () => {
        if (current.current !== note) return;
        current.current = null;
        oscillator.disconnect();
        gain.disconnect();
        setActive(null);
      };
      oscillator.start(start);
      oscillator.stop(start + 1.75);
      current.current = note;
      setActive(index);
      setFailed(false);
      try {
        await audio.resume();
      } catch {
        if (current.current === note) {
          stop();
          setActive(null);
          setFailed(true);
        }
      }
    } catch {
      setFailed(true);
    }
  }

  return (
    <section id="lab" tabIndex={-1} className="section">
      <div className="eyebrow">04 / {t.lab}</div>
      <h2>{t.lab}</h2>
      <p>{t.labNote}</p>
      <div className="pads">
        {t.pads.map((name, index) => (
          <button
            key={index}
            className={active === index ? "pad active" : "pad"}
            aria-pressed={active === index}
            onClick={() => play(index)}
          >
            <span>{name}</span>
            {active === index ? (
              <Square size={20} aria-hidden="true" />
            ) : (
              <Play size={20} aria-hidden="true" />
            )}
          </button>
        ))}
      </div>
      <p role="status">{failed && t.audioError}</p>
    </section>
  );
}

const faqTopics = [
  [/merch|tienda|compr|shop|bitcoin|stripe/i, "storeNote"],
  [/show|tour|conciert|fecha/i, "showsNote"],
  [/remix|audio|stem|sample|lab/i, "labNote"],
  [/album|álbum|disc|música|music/i, "musicNote"],
  [/archiv|download|descarga/i, "archiveNote"],
  [/banda|band|austin|máscara|mask/i, "aboutText"],
];

function Agent({ t }) {
  const dialog = useRef(null);
  const launcher = useRef(null);
  const input = useRef(null);
  const [open, setOpen] = useState(false);
  const [question, setQuestion] = useState("");
  const [messages, setMessages] = useState([]);

  function submit(event) {
    event.preventDefault();
    const text = question.trim();
    if (!text) return;
    const topic =
      faqTopics.find(([pattern]) => pattern.test(text))?.[1] ?? "faqUnknown";
    setMessages((previous) => [...previous, { text, topic }]);
    setQuestion("");
  }

  return (
    <>
      <button
        ref={launcher}
        className="agent-fab"
        aria-haspopup="dialog"
        aria-expanded={open}
        onClick={() => {
          dialog.current.showModal();
          input.current.focus();
          setOpen(true);
        }}
      >
        <MessageCircle size={19} aria-hidden="true" />
        <span>{t.manager}</span>
      </button>
      <dialog
        ref={dialog}
        className="agent-panel"
        aria-labelledby="faq-title"
        onClose={() => {
          setOpen(false);
          launcher.current.focus();
        }}
      >
        <div className="agent-head">
          <strong id="faq-title">{t.manager}</strong>
          <button onClick={() => dialog.current.close()} aria-label={t.close}>
            <X size={20} />
          </button>
        </div>
        <div
          className="chat-log"
          role="log"
          tabIndex={0}
          aria-label={t.manager}
        >
          {messages.map(({ text, topic }, index) => (
            <div key={index}>
              <p className="question">{text}</p>
              <p>{t[topic]}</p>
            </div>
          ))}
        </div>
        <form onSubmit={submit}>
          <input
            ref={input}
            aria-label={t.ask}
            placeholder={t.ask}
            value={question}
            maxLength={240}
            onChange={(event) => setQuestion(event.target.value)}
          />
          <button type="submit">{t.send}</button>
        </form>
        <small>{t.faqNote}</small>
      </dialog>
    </>
  );
}

export default function App() {
  const [lang, setLang] = useState("es"),
    [menu, setMenu] = useState(false);
  const t = copy[lang];
  const menuButton = useRef(null);
  const navigation = useRef(null);
  useEffect(() => {
    if (menu) navigation.current.querySelector("a")?.focus();
  }, [menu]);
  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = t.title;
    document.querySelector('meta[name="description"]').content = t.description;
  }, [lang, t]);
  function navigate(event) {
    setMenu(false);
    document.querySelector(event.currentTarget.hash)?.focus();
  }
  const links = [
    ["about", t.about],
    ["music", t.music],
    ["shows", t.shows],
    ["merch", t.store],
    ["lab", t.lab],
    ["archive", t.archive],
  ];
  return (
    <>
      <header
        className="topbar"
        onKeyDown={(event) => {
          if (menu && event.key === "Escape") {
            setMenu(false);
            menuButton.current.focus();
          }
        }}
      >
        <a className="brand" href="#home">
          AUSTIN<span>TV</span>
          <span className="brand-dot">●</span>
        </a>
        <nav
          ref={navigation}
          id="main-navigation"
          aria-label={t.navigation}
          className={menu ? "nav open" : "nav"}
        >
          {links.map(([id, label]) => (
            <a key={id} onClick={navigate} href={"#" + id}>
              {label}
            </a>
          ))}
        </nav>
        <div className="controls">
          <button
            className="language"
            onClick={() => setLang(lang === "es" ? "en" : "es")}
            aria-label={
              lang === "es"
                ? "ES / EN · " + t.switchLanguage
                : "EN / ES · " + t.switchLanguage
            }
          >
            <Globe2 size={16} />
            {lang.toUpperCase()} / {lang === "es" ? "EN" : "ES"}
          </button>
          <button
            ref={menuButton}
            className="menu-button"
            onClick={() => setMenu(!menu)}
            aria-label={t.menu}
            aria-expanded={menu}
            aria-controls="main-navigation"
          >
            {menu ? <X /> : <Menu />}
          </button>
        </div>
      </header>
      <main>
        <section className="hero" id="home">
          <div className="hero-texture" />
          <div className="hero-content">
            <p className="eyebrow">{t.location}</p>
            <h1>
              AUSTIN
              <br />
              <em>TV</em>
              <span className="asterisk" aria-hidden="true">
                ✳
              </span>
            </h1>
            <p className="hero-sub">{t.subtitle}</p>
            <a href="#about" className="pill">
              {t.enter}
              <ArrowUpRight size={18} />
            </a>
          </div>
          <div className="hero-bottom">
            <span>{t.motto}</span>
            <a href="#about">{t.explore} ↓</a>
          </div>
        </section>
        <section className="statement" id="about" tabIndex={-1}>
          <div className="eyebrow">01 / {t.about}</div>
          <div className="statement-grid">
            <h2>
              {t.aboutHeading[0]}
              <br />
              <i>{t.aboutHeading[1]}</i>
            </h2>
            <div>
              <p>{t.aboutText}</p>
              <a
                href={instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="text-link"
              >
                <Instagram size={18} /> INSTAGRAM <ArrowUpRight size={16} />
              </a>
            </div>
          </div>
        </section>
        <section id="music" tabIndex={-1} className="section music">
          <div className="eyebrow">02 / {t.music}</div>
          <h2>
            {t.musicHeading[0]}
            <br />
            <i>{t.musicHeading[1]}</i>
          </h2>
          <p>{t.musicNote}</p>
          <div className="timeline">
            {releases.map(({ year, title, slug }) => (
              <a
                key={slug}
                href={`https://austin-tv.bandcamp.com/album/${slug}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span>{year}</span>
                <strong lang="es">{title}</strong>
                <ArrowUpRight size={24} aria-hidden="true" />
              </a>
            ))}
          </div>
        </section>
        <section id="shows" tabIndex={-1} className="section">
          <div className="eyebrow">03 / {t.shows}</div>
          <h2>{t.shows}</h2>
          <p>{t.showsNote}</p>
        </section>
        <SoundLab t={t} />
        <section id="merch" tabIndex={-1} className="section store">
          <div className="eyebrow">05 / {t.store}</div>
          <h2>
            {t.merchHeading[0]}
            <br />
            <i>{t.merchHeading[1]}</i>
          </h2>
          <div className="placeholder-card">
            <ShoppingBag size={34} />
            <p>{t.storeNote}</p>
            <span>{t.coming}</span>
          </div>
        </section>
        <section id="archive" tabIndex={-1} className="section">
          <div className="eyebrow">06 / {t.archive}</div>
          <h2>{t.archive}</h2>
          <p>{t.archiveNote}</p>
        </section>
      </main>
      <footer>
        <span>AUSTIN TV</span>
        <p>{t.fan}</p>
        <p>{t.motto}</p>
        <a href={instagram} target="_blank" rel="noopener noreferrer">
          INSTAGRAM ↗
        </a>
      </footer>
      <Agent t={t} />
    </>
  );
}
