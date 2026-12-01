export default function BrandLogo() {
  return (
    <span className="brand-logo-lockup">
      <svg
        width="34"
        height="34"
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="brand-logo-mark"
        aria-hidden="true"
      >
        <rect width="36" height="36" rx="6" fill="#111111" />
        {/* Architectural accent bar */}
        <rect x="26" y="6" width="4" height="24" rx="1" fill="#E82E31" />
        {/* Stylized geometric S + R + H monogram */}
        <path
          d="M12.5 11.2H7.8C6.9 11.2 6.3 11.8 6.3 12.6C6.3 13.4 6.9 13.9 7.8 14.1L10.8 14.6C12.3 14.9 13.2 15.8 13.2 17.3C13.2 19 11.8 20.1 9.8 20.1H6.2M15.4 20.1V11.2H19.4C21.1 11.2 22.1 12.2 22.1 13.7C22.1 15 21.3 15.9 19.9 16.2L22.3 20.1M15.4 16.3H19.1"
          stroke="#FFFFFF"
          strokeWidth="2.1"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M6.4 24.8H22.2"
          stroke="rgba(255,255,255,0.28)"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </svg>
      <span className="brand-logo-text">
        SR<span className="text-primary">H</span>
      </span>
    </span>
  );
}
