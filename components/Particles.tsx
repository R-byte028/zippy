"use client";

export default function Particles() {
  return (
    <>
      {Array.from({ length: 15 }).map((_, i) => (
        <div key={i} className="particle" />
      ))}
    </>
  );
}
