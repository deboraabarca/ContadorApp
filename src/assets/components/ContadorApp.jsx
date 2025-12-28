import React, { useState } from "react";
import styles from "./ContadorApp.module.css";

const ContadorApp = () => {
  const [count, setCount] = useState(0);
  const max = 10;
  const min = 0;

  const incrementar = () => {
    if (count < max) setCount(count + 1);
  };
  const disminuir = () => {
    if (count > min) setCount(count - 1);
  };
  const resetear = () => setCount(0);

  return (
    <div className={styles.container}>
      <h2 className={styles.title}>Contador React </h2>
      <p
        className={styles.number}
        style={{
          color:
            count === max ? "#4CAF50" : count === min ? "#F44336" : "#0E284E",
          transform: `scale(${1 + count * 0.05})`,
        }}
      >
        {count}
      </p>
      <div className={styles.buttonsContainer}>
        <button className={styles.button} onClick={disminuir}>
          –
        </button>
        <button className={styles.button} onClick={incrementar}>
          +
        </button>
        <button className={styles.resetButton} onClick={resetear}>
          Reset
        </button>
      </div>
      {(count === max || count === min) && (
        <p className={styles.message}>
          {count === max ? "¡Llegaste al máximo!" : "¡Llegaste al mínimo!"}
        </p>
      )}
    </div>
  );
};

export default ContadorApp;
