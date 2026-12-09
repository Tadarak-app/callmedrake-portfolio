"use client";

import Image from "next/image";
import { useState } from "react";
import { historicalFigures } from "@/lib/content";
import styles from "./hall-of-fame-scene.module.css";

type Figure = (typeof historicalFigures)[number];
type FigureKey = "drake" | "mehmed" | "khizr" | "oruc";

type Portrait = {
  key: FigureKey;
  name: string;
  image: string;
  alt: string;
  index: string;
};

const portraits: Portrait[] = [
  {
    key: "drake",
    name: "Sir Francis Drake",
    image: "/hall-of-fame/sir-francis-drake.webp",
    alt: "Sir Francis Drake portrait from the supplied Hall of Fame reference",
    index: "01"
  },
  {
    key: "mehmed",
    name: "Sultan Mehmed the Conqueror",
    image: "/hall-of-fame/sultan-mehmed.webp",
    alt: "Sultan Mehmed the Conqueror portrait from the supplied Hall of Fame reference",
    index: "02"
  },
  {
    key: "khizr",
    name: "Khizr Reis",
    image: "/hall-of-fame/khizr-reis.webp",
    alt: "Khizr Reis portrait from the supplied Hall of Fame reference",
    index: "03"
  },
  {
    key: "oruc",
    name: "Oruç Reis",
    image: "/hall-of-fame/oruc-reis.webp",
    alt: "Oruç Reis portrait from the supplied Hall of Fame reference",
    index: "04"
  }
];

const placementClass: Record<FigureKey, string> = {
  drake: styles.floatDrake,
  mehmed: styles.floatMehmed,
  khizr: styles.floatKhizr,
  oruc: styles.floatOruc
};

const figureByName = new Map<string, Figure>(historicalFigures.map((figure) => [figure.name, figure]));

const storyLines: Record<FigureKey, string> = {
  drake: "Knighted for circumnavigating the globe, he later unleashed devastating fireships to shatter the Spanish Armada (1588).",
  mehmed: "Captured Constantinople in 1453 at the age of 21, expanded the Ottoman Empire, and established code laws known as the Kanunname.",
  khizr: "At Preveza (1538), Khizr Reis’s fleet overcame the Holy League under Andrea Doria, securing Ottoman command of the Mediterranean.",
  oruc: "Oruç Reis helped rescue Muslim refugees from Spain to Algiers (1504–1510), earning the beloved title “Father.”"
};

function FigureCard({ portrait, figure }: { portrait: Portrait; figure: Figure }) {
  const [isFlipped, setIsFlipped] = useState(false);

  return <div className={`${styles.cardFloat} ${placementClass[portrait.key]}`}>
    <button
      type="button"
      className={styles.flipButton}
      aria-label={isFlipped ? `Show the portrait of ${figure.name}` : `Read the story of ${figure.name}`}
      aria-pressed={isFlipped}
      onClick={() => setIsFlipped((flipped) => !flipped)}
    >
      <span className={`${styles.cardInner} ${isFlipped ? styles.isFlipped : ""}`}>
        <span className={`${styles.face} ${styles.front}`} aria-hidden={isFlipped}>
          <Image
            src={portrait.image}
            alt={portrait.alt}
            fill
            sizes="(max-width: 720px) 43vw, 220px"
            className={styles.portrait}
          />
          <span className={styles.portraitShade}/>
          <span className={styles.cardIndex}>{portrait.index} / THE FLEET</span>
          <span className={styles.frontLabel}>
            <span className={styles.frontName}>{figure.name}</span>
            <span className={styles.frontMeta}>{figure.era} · TAP TO TURN</span>
          </span>
        </span>
        <span className={`${styles.face} ${styles.back}`} aria-hidden={!isFlipped}>
          <span className={styles.backKicker}>{figure.epithet}</span>
          <span className={styles.backName}>{figure.name}</span>
          <span className={styles.backEra}>{figure.era}</span>
          <span className={styles.backCopy}>{storyLines[portrait.key]}</span>
          <span className={styles.backAction}>TAP TO RETURN TO PORTRAIT</span>
        </span>
      </span>
    </button>
  </div>;
}

function GoldenHind() {
  return <svg viewBox="0 0 360 170" role="img" aria-label="Golden Hind sailing ship">
    <path d="M28 130c39 8 68 12 106 10 45-2 99-3 158-14-14 25-44 36-107 37-66 1-122-7-157-33Z" fill="#301f18" stroke="#d3ad4b" strokeWidth="3"/>
    <path d="M44 116V81h17V68h25v48Z" fill="#5b2920" stroke="#d2a94b" strokeWidth="2"/>
    <path d="M51 87h5v7h-5Zm11-9h5v7h-5Zm11 11h5v7h-5Zm9-13h5v7h-5Z" fill="#e3c875"/>
    <path d="M54 133h226M111 143h165M142 151h101" stroke="#b58a3c" strokeWidth="2"/>
    <path d="M78 121h186" stroke="#e1c56d" strokeWidth="2.4"/>
    <path d="M69 127h205" stroke="#9e4528" strokeWidth="4" strokeDasharray="2 8"/>
    <path d="M105 126V27m77 99V15m72 105V39" stroke="#3b2b1e" strokeWidth="5"/>
    <g fill="#e8d8ac" stroke="#997746" strokeWidth="2">
      <path d="M77 45h58l-3 25H80Z"/>
      <path d="M60 76h81l-4 29H68Z"/>
      <path d="M148 34h68l-4 29h-60Z"/>
      <path d="M130 66h106l-5 33h-94Z"/>
      <path d="M119 102h116l-5 17h-106Z"/>
      <path d="M238 51h47l-3 24h-43Z"/>
      <path d="M229 81h64l-4 24h-57Z"/>
    </g>
    <path d="M106 46v22m-24-11h51m-28 20v25m-34-13h71m40-54v27m-29-14h58m-42 34v34m-45-17h92m38-36v22m-22-11h42m-39 31v22m-31-11h54" fill="none" stroke="#ab8d56" strokeOpacity=".72" strokeWidth="1.2"/>
    <path d="M81 69h83m-68 11h77m43-8h72m-64 12h58" stroke="#8d7043" strokeWidth="2.2"/>
    <path d="M105 27 52 112m53-85 58 83m19-95L63 111m119-96 104 104m-104-104 62 105m14-81 54 67" fill="none" stroke="#c9b77f" strokeOpacity=".76" strokeWidth="1"/>
    <path d="M272 113 320 91m-41-17 41 17-40 19Z" fill="#e8d8ac" stroke="#997746" strokeWidth="1.5"/>
    <path d="M48 112h226l-10 18H61Z" fill="#b38a39" stroke="#f0d98e" strokeWidth="2"/>
    <path d="M182 15h31l-4 17h-27Z" fill="#f5eedc" stroke="#8d7043" strokeWidth="1.2"/>
    <path d="M196.5 16v15m-13-7.5h28" stroke="#bd2730" strokeWidth="3.8"/>
    <path d="M100 27h20l-9 12Zm153 12h20l-9 12Z" fill="#a52b2d" stroke="#ead99c" strokeWidth="1.5"/>
    <path d="M7 158q24-9 48 0t48 0 48 0 48 0 48 0 48 0 48 0" fill="none" stroke="#9ebbc0" strokeOpacity=".78" strokeWidth="3"/>
    <path d="M12 165q22-7 44 0t44 0 44 0 44 0 44 0 44 0 44 0" fill="none" stroke="#527f8d" strokeOpacity=".74" strokeWidth="2"/>
  </svg>;
}

function OttomanGalley() {
  return <svg viewBox="0 0 420 220" role="img" aria-label="Ottoman fast-manoeuvring galley with long multiple swept oars">
    <path d="M34 112c58 8 112 13 179 11 66-1 126-9 173-22-21 32-77 48-173 49-84 1-147-10-179-38Z" fill="#251b19" stroke="#d4af57" strokeWidth="3"/>
    <path d="M62 119h298M94 132h231M139 142h145" stroke="#a9823b" strokeWidth="2"/>
    <path d="M78 116v14m24-10v15m24-12v15m24-12v15m24-13v15m24-13v15m24-14v15m24-15v15m24-17v15m24-19v15" stroke="#d2b46e" strokeWidth="2"/>
    <path d="M208 117V21m78 92V54" stroke="#33261d" strokeWidth="5"/>
    <path d="M203 30 139 105h64Zm8 7 67 68h-67Zm81 23-51 45h51Z" fill="#dfd0a6" stroke="#a98a51" strokeWidth="2"/>
    <path d="M211 22h34v18l-34-4Z" fill="#a4252a" stroke="#ecdca4" strokeWidth="1.2"/>
    <circle cx="224" cy="30" r="6.2" fill="#f4ead2"/>
    <circle cx="227" cy="28" r="5.2" fill="#a4252a"/>
    <path d="m237 25 1.4 3 3.3.4-2.4 2.3.6 3.3-2.9-1.6-2.9 1.6.6-3.3-2.4-2.3 3.3-.4Z" fill="#f4ead2"/>
    <path d="M66 111 9 162m72-46-52 58m75-55-46 63m69-60-40 66m64-63-33 69m57-68-26 71m50-71-18 73m39-74-8 75m29-76 5 73m24-76 19 70m5-74 31 64m-3-68 42 54" fill="none" stroke="#c6a15e" strokeWidth="3" strokeLinecap="round"/>
    <path d="M5 204q25-10 50 0t50 0 50 0 50 0 50 0 50 0 50 0 50 0 50 0" fill="none" stroke="#9ebbc0" strokeOpacity=".8" strokeWidth="3"/>
    <path d="M17 212q22-7 44 0t44 0 44 0 44 0 44 0 44 0 44 0 44 0" fill="none" stroke="#527f8d" strokeOpacity=".7" strokeWidth="2"/>
  </svg>;
}

export function HallOfFameScene() {
  return <section className={styles.scene} aria-label="Interactive Hall of Fame portraits and ships">
    <div className={styles.sceneGuide}>
      <span className={styles.sceneEyebrow}>FOUR VOYAGES · TWO VESSELS</span>
      <span className={styles.sceneHint}>Select any portrait to turn it and read its story.</span>
    </div>
    <div className={styles.stage}>
      <span className={styles.stageMark} aria-hidden="true">N · 24°</span>
      <figure className={`${styles.ship} ${styles.goldenHind}`}>
        <GoldenHind/>
      </figure>
      <figure className={`${styles.ship} ${styles.ottomanGalley}`}>
        <OttomanGalley/>
      </figure>
      {portraits.map((portrait) => {
        const figure = figureByName.get(portrait.name);
        return figure ? <FigureCard key={portrait.key} portrait={portrait} figure={figure}/> : null;
      })}
      <span className={styles.stageCoordinates} aria-hidden="true">THE MEDITERRANEAN · 1492—1588</span>
    </div>
    <details className="hall-text-index" id="hall-of-fame-text-index">
      <summary>Read all four portrait stories as text</summary>
      <ol>{portraits.map((portrait) => {
        const figure = figureByName.get(portrait.name);
        return figure ? <li key={portrait.key}><h2>{figure.name}</h2><p>{figure.epithet} · {figure.era}</p><p>{storyLines[portrait.key]}</p></li> : null;
      })}</ol>
    </details>
  </section>;
}
