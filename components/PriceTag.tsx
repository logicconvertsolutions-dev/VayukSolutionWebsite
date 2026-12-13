import React from 'react';
import { STARTING_PRICE } from '../constants';

// "Starting at $X" for the missed-call offer. Shows a loud placeholder until STARTING_PRICE is set.
const PriceTag: React.FC<{ className?: string; dark?: boolean }> = ({ className = '', dark = false }) =>
  STARTING_PRICE ? (
    <p className={`font-heading font-bold ${dark ? 'text-white' : 'text-accent'} ${className}`}>
      Starting at <span className="text-brand">{STARTING_PRICE}</span>
    </p>
  ) : (
    <p className={`inline-block px-4 py-2 rounded-xl border-2 border-dashed border-amber-400 bg-amber-50 text-amber-800 font-heading font-bold ${className}`}>
      Starting at [price to be set]
    </p>
  );

export default PriceTag;
