import React from 'react';
import { PATHS } from '../constants.ts';
import type { RichText } from '../copy/types.ts';

export const Rich: React.FC<{ text: RichText }> = ({ text }) => {
  if (typeof text === 'string') return <>{text}</>;
  return (
    <>
      {text.map((part, i) => {
        if (typeof part === 'string') return part;
        if ('strong' in part) return <strong key={i}>{part.strong}</strong>;
        return (
          <a key={i} href={PATHS[part.page]}>
            {part.label}
          </a>
        );
      })}
    </>
  );
};
