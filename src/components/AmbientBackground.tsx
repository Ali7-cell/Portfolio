export default function AmbientBackground() {
  return (
    <div
      className="fixed inset-0 pointer-events-none overflow-hidden"
      style={{ zIndex: 0 }}
      aria-hidden="true"
    >
      <div className="absolute inset-0 bg-[var(--bg-primary)] transition-colors duration-300" />

      {/* Soft Clay Light-Blue Orbs */}
      <div
        className="absolute -top-24 -left-24 w-[460px] h-[460px] rounded-full blur-[110px] opacity-55 dark:opacity-20"
        style={{
          background: 'radial-gradient(circle, rgba(56, 189, 248, 0.38) 0%, transparent 70%)',
        }}
      />
      <div
        className="absolute top-[30%] -right-24 w-[480px] h-[480px] rounded-full blur-[120px] opacity-45 dark:opacity-20"
        style={{
          background: 'radial-gradient(circle, rgba(37, 99, 235, 0.28) 0%, transparent 70%)',
        }}
      />
      <div
        className="absolute bottom-[-10%] left-[25%] w-[420px] h-[420px] rounded-full blur-[120px] opacity-40 dark:opacity-15"
        style={{
          background: 'radial-gradient(circle, rgba(14, 165, 233, 0.26) 0%, transparent 70%)',
        }}
      />
    </div>
  );
}
