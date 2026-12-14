// components/customer/Photo.jsx – a photo that quietly disappears if the link is broken
// Put it inside a box that has the attribute data-ph (the CSS makes it fill the box).
import { useState } from "react";

export default function Photo({ src, alt = "", onState }) {
  const [ok, setOk] = useState(true);
  if (!src || !ok) return null;
  return (
    <img className="phi ok" src={src} alt={alt}
      onLoad={() => onState?.(true)}
      onError={() => { setOk(false); onState?.(false); }} />
  );
}
