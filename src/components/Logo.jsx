export default function Logo() {
  return (
    <span className="logo">
      <svg viewBox="0 0 40 40" width="34" height="34" aria-hidden="true">
        <path fill="var(--indigo)" d="M4 4h32v14L18 36H4z" />
        <path fill="var(--avesso-escuro)" d="M36 18 18 36V18z" />
        <path
          fill="none"
          stroke="var(--linha)"
          strokeWidth="2.6"
          strokeDasharray="4.4 3"
          d="M9.500 31V9.500H31"
        />
      </svg>
      Avesso
    </span>
  );
}
