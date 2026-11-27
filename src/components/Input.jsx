import React from 'react';

export default function Input({ label, inputType = 'text', ...props }) {
  return <label className="field">{label && <span>{label}</span>}<input type={inputType} {...props} /></label>;
}
