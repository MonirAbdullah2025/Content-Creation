import React from 'react';
import {theme} from '../theme';

type Props = {
  children: React.ReactNode;
  style?: React.CSSProperties;
  accentTop?: boolean;
};

export const CreamCard: React.FC<Props> = ({children, style, accentTop = true}) => {
  return (
    <div
      style={{
        backgroundColor: theme.colors.creamCard,
        color: theme.colors.ink,
        borderRadius: 20,
        border: `3px solid ${theme.colors.accentRed}`,
        borderTopWidth: accentTop ? 12 : 3,
        boxShadow: '0 24px 60px rgba(0,0,0,0.42)',
        padding: '32px 38px',
        ...style,
      }}
    >
      {children}
    </div>
  );
};
