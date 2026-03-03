import React from 'react'

import styles from './BorderReveal.module.css';

export const BorderReveal = () => {
  return (
    <>
      <svg width="0" height="0" style={{ position: 'absolute' }}>
        <defs>
          <mask id="borderRevealMask">
            <rect width="100%" height="100%" fill="white" />
            <rect x="0" y="0" width="var(--border-width)" height="100%" fill="black" />
            <rect x="calc(100% - var(--border-width))" y="0" width="var(--border-width)" height="100%" fill="black" />
          </mask>
        </defs>
      </svg>
      <div className={styles.borderReveal}>
        <div className={styles.borderReveal__left}></div>
        <div className={styles.borderReveal__right}></div>
      </div>
    </>
  )
}
