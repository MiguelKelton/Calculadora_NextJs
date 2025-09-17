"use client";
import { useState } from "react";
import Display from "./Display";
import ButtonGrid from "./ButtonGrid";
import styles from "../style.module.css";

export default function Calculator() {
  const [input, setInput] = useState("0");

  const handleClick = (value) => {
    if (value === "C") {
      setInput("0");
    } else if (value === "=") {
      try {
        setInput(eval(input).toString());
      } catch {
        setInput("Erro");
      }
    } else {
      setInput((prev) => (prev === "0" ? value : prev + value));
    }
  };

  return (
    <div className={styles.calculator}>
      <Display value={input} />
      <ButtonGrid onButtonClick={handleClick} />
    </div>
  );
}
