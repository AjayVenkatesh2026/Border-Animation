import React, { useState } from 'react'

import styles from './BorderRevealConic.module.css';

export const BorderRevealConic = () => {
  const [isAnimating, setIsAnimating] = useState(false);

  const handleClick = () => {
    setIsAnimating(false);
    // Reset animation by removing and re-adding the class
    setTimeout(() => {
      setIsAnimating(true);
    }, 10);
  };

  return (
    <div className={`${styles.borderRevealContainer} ${isAnimating ? styles.animate : ''}`}>
      <button 
        className={styles.triggerButton}
        onClick={handleClick}
      >
        Reveal Border
      </button>
      <div className={`${styles.borderReveal} `}></div>
      <div className={styles.blurContainer}>
        <div className={`${styles.blur} ${isAnimating ? styles.animate : ''}`}></div>
      </div>
    </div>
  )
}
