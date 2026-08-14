import React, { useState } from 'react';
import { useScrambleText } from '../hooks/useScrambleText';

export default function ScrambleText({ text, className = '', speed = 25, scrambleOnHover = true }) {
  const [isHovered, setIsHovered] = useState(false);
  const scrambled = useScrambleText(text, isHovered, speed);

  return (
    <span
      className={className}
      onMouseEnter={() => scrambleOnHover && setIsHovered(true)}
      onMouseLeave={() => scrambleOnHover && setIsHovered(false)}
    >
      {scrambleOnHover ? scrambled : text}
    </span>
  );
}
