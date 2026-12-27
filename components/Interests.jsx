"use client";

import { useState } from "react";
import styles from "./Interests.module.css";

const suits = ["♥", "♠", "♦", "♣"];

function Flourish({ effect, turn }) {
  if (effect === "magic") {
    return (
      <span className={styles.trick}>
        <span className={styles.back} />
        <span className={styles.back} />
        <span className={styles.ace} data-red={turn % 2 === 1}>{suits[(turn - 1) % suits.length]}</span>
      </span>
    );
  }

  if (effect === "guitar") {
    return (
      <svg className={styles.strings} viewBox="0 0 60 12" preserveAspectRatio="none">
        {[2, 6, 10].map((y) => <path key={y} d={`M0 ${y} q30 -9 60 0`} />)}
      </svg>
    );
  }

  return (
    <svg className={styles.wave} viewBox="0 0 60 10" preserveAspectRatio="none">
      <path d="M0 5 q5 -5 10 0 t10 0 10 0 10 0 10 0 10 0 10 0 10 0 10 0 10 0" />
    </svg>
  );
}

function Hobby({ effect, text }) {
  const [turn, setTurn] = useState(0);
  function play() {
    setTurn((value) => value + 1);
  }
  return (
    <button type="button" className={styles.hobby} onClick={play}
      onPointerEnter={(event) => { if (event.pointerType === "mouse") play(); }}>
      {text}
      {turn > 0 && (
        <span key={turn} className={styles.flourish} aria-hidden="true">
          <Flourish effect={effect} turn={turn} />
        </span>
      )}
    </button>
  );
}

export default function Interests({ parts }) {
  return (
    <p className="personal">
      {parts.map((part) => typeof part === "string" ? part : <Hobby key={part.effect} {...part} />)}
    </p>
  );
}
