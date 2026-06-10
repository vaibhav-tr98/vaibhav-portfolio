export default function FloatingParticles() {
  return (
    <>
      {[...Array(25)].map((_, i) => (
        <div
          key={i}
          className="fixed rounded-full bg-cyan-400/20 pointer-events-none"
          style={{
            width: `${Math.random() * 10 + 5}px`,
            height: `${Math.random() * 10 + 5}px`,
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
          }}
        />
      ))}
    </>
  );
}