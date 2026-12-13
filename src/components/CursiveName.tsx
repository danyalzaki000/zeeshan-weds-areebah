import React from 'react';

/**
 * Renders cursive text with an unmistakable uppercase cursive 'A' (using Alex Brush,
 * designed by the same foundry as Great Vibes) so "Areebah" reads clearly as capitalised.
 */
export const CursiveName: React.FC<{ text: string }> = ({ text }) => {
  const parts = text.split(/(A)/g);
  return (
    <>
      {parts.map((part, idx) =>
        part === 'A' ? (
          <span
            key={idx}
            style={{ fontFamily: "'Alex Brush', 'Great Vibes', cursive" }}
            className="inline-block text-[1.06em]"
          >
            A
          </span>
        ) : (
          <React.Fragment key={idx}>{part}</React.Fragment>
        )
      )}
    </>
  );
};
