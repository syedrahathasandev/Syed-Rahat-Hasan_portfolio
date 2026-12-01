export function TechLogo({ id }) {
  switch (id) {
    case 'html5':
      return (
        <svg viewBox="0 0 32 32" width="32" height="32" aria-hidden="true">
          <path fill="#E34F26" d="M5 3l2 22.5L16 28l9-2.5L27 3H5z" />
          <path fill="#EF652A" d="M16 5v20.9l7.3-2L24.9 5H16z" />
          <path
            fill="#FFF"
            d="M16 12.6h-4.1l-.3-3.2H16V6.3H8.3l.8 9.4H16v-3.1zm0 7.7l-3.5-1-.2-2.5H9.2l.4 4.8 6.4 1.8v-3.1z"
          />
          <path
            fill="#EBEBEB"
            d="M16 12.6v3.1h3.8l-.4 3.6-3.4 1v3.1l6.4-1.8.8-9H16zm0-6.3v3.1h7.4l.3-3.1H16z"
          />
        </svg>
      );
    case 'css3':
      return (
        <svg viewBox="0 0 32 32" width="32" height="32" aria-hidden="true">
          <path fill="#1572B6" d="M5 3l2 22.5L16 28l9-2.5L27 3H5z" />
          <path fill="#33A9DC" d="M16 5v20.9l7.3-2L24.9 5H16z" />
          <path
            fill="#FFF"
            d="M16 12.6H9.2l.3 3.1H16v-3.1zm0-6.3H8.6l.3 3.1H16V6.3zm0 14l-3.4-1-.2-2.4H9.3l.4 4.8 6.3 1.8v-3.2z"
          />
          <path
            fill="#EBEBEB"
            d="M16 12.6v3.1h3.7l-.4 3.6-3.3 1v3.2l6.3-1.8.9-9.1H16zm0-6.3v3.1h7.2l.3-3.1H16z"
          />
        </svg>
      );
    case 'bootstrap':
      return (
        <svg viewBox="0 0 32 32" width="32" height="32" aria-hidden="true">
          <rect x="3" y="4" width="26" height="24" rx="5" fill="#7952B3" />
          <path
            fill="#FFF"
            d="M11.3 9h5.6c2.4 0 4 1.2 4 3.2 0 1.4-.9 2.5-2.2 2.9v.1c1.7.3 2.8 1.5 2.8 3.3 0 2.3-1.8 3.7-4.5 3.7h-5.7V9zm2.8 5.4h2.4c1.2 0 2-.6 2-1.6s-.8-1.5-2-1.5h-2.4v3.1zm0 5.6h2.7c1.4 0 2.2-.6 2.2-1.8 0-1.1-.8-1.7-2.2-1.7h-2.7V20z"
          />
        </svg>
      );
    case 'javascript':
      return (
        <svg viewBox="0 0 32 32" width="32" height="32" aria-hidden="true">
          <rect x="3" y="3" width="26" height="26" rx="2" fill="#F7DF1E" />
          <path
            fill="#111"
            d="M18.6 23.4c.5.9 1.2 1.6 2.5 1.6 1 0 1.7-.5 1.7-1.2 0-.9-.7-1.2-1.8-1.7l-.6-.3c-1.8-.8-3-1.7-3-3.8 0-1.9 1.4-3.3 3.7-3.3 1.6 0 2.8.6 3.6 2l-2 1.3c-.4-.8-.9-1.1-1.6-1.1-.8 0-1.2.5-1.2 1.1 0 .8.5 1.1 1.6 1.6l.6.3c2.1.9 3.3 1.8 3.3 3.9 0 2.3-1.8 3.5-4.2 3.5-2.3 0-3.9-1.1-4.6-2.6l2-1.3zm-8.4.2c.4.7.8 1.3 1.6 1.3.8 0 1.4-.3 1.4-1.6v-8.4h2.5v8.5c0 2.6-1.5 3.8-3.8 3.8-2 0-3.2-1-3.8-2.3l2.1-1.3z"
          />
        </svg>
      );
    case 'react':
      return (
        <svg viewBox="0 0 32 32" width="32" height="32" aria-hidden="true">
          <circle cx="16" cy="16" r="2.6" fill="#00D8FF" />
          <g fill="none" stroke="#00D8FF" strokeWidth="1.6">
            <ellipse cx="16" cy="16" rx="12" ry="4.6" />
            <ellipse cx="16" cy="16" rx="12" ry="4.6" transform="rotate(60 16 16)" />
            <ellipse cx="16" cy="16" rx="12" ry="4.6" transform="rotate(120 16 16)" />
          </g>
        </svg>
      );
    case 'tailwind':
      return (
        <svg viewBox="0 0 32 32" width="32" height="32" aria-hidden="true">
          <path
            fill="#06B6D4"
            d="M16 7.5c-3.7 0-6 1.8-6.9 5.5 1.4-1.8 3-2.5 4.8-2 1 .3 1.8 1 2.6 1.9 1.4 1.4 3 3 6.5 3 3.7 0 6-1.8 6.9-5.5-1.4 1.8-3 2.5-4.8 2-1-.3-1.8-1-2.6-1.9-1.4-1.4-3-3-6.5-3zM9.1 15.8c-3.7 0-6 1.8-6.9 5.5 1.4-1.8 3-2.5 4.8-2 1 .3 1.8 1 2.6 1.9 1.4 1.4 3 3 6.5 3 3.7 0 6-1.8 6.9-5.5-1.4 1.8-3 2.5-4.8 2-1-.3-1.8-1-2.6-1.9-1.4-1.4-3-3-6.5-3z"
          />
        </svg>
      );
    case 'react-router':
      return (
        <svg viewBox="0 0 32 32" width="32" height="32" aria-hidden="true">
          <circle cx="8" cy="22" r="3.2" fill="#F44250" />
          <circle cx="16" cy="10" r="3.2" fill="#111" />
          <circle cx="24" cy="22" r="3.2" fill="#F44250" />
          <path
            d="M10.5 22h11M9.5 19.3l5-6.6M22.5 19.3l-5-6.6"
            stroke="#111"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      );
    case 'vite':
      return (
        <svg viewBox="0 0 32 32" width="32" height="32" aria-hidden="true">
          <path fill="#646CFF" d="M28.5 6.4L16.7 27.6c-.3.5-1.1.5-1.4 0L3.5 6.4c-.3-.6.2-1.3.9-1.2l11.6 2.1c.2 0 .3 0 .5 0l11.1-2.1c.7-.1 1.2.6.9 1.2z" />
          <path
            fill="#FFC517"
            d="M21.4 3.5l-8.6 1.7c-.2 0-.3.2-.3.4l-.6 8.9c0 .3.3.5.5.4l2.4-.5c.3-.1.6.2.5.5l-.7 3.6c-.1.3.2.6.5.5l1.5-.4c.3-.1.6.2.5.5l-1.1 5.5c-.1.4.4.7.7.3l.2-.2 7.5-14.9c.1-.3-.1-.6-.4-.5l-2.5.5c-.3.1-.6-.2-.5-.5l1.6-5.7c.1-.3-.2-.6-.5-.5z"
          />
        </svg>
      );
    case 'nodejs':
      return (
        <svg viewBox="0 0 32 32" width="32" height="32" aria-hidden="true">
          <path
            fill="#339933"
            d="M16 2.5L4.5 9.1v13.8L16 29.5l11.5-6.6V9.1L16 2.5z"
          />
          <text
            x="16"
            y="19.5"
            textAnchor="middle"
            fill="#FFF"
            fontSize="9.5"
            fontWeight="700"
            fontFamily="sans-serif"
          >
            JS
          </text>
        </svg>
      );
    case 'express':
      return (
        <svg viewBox="0 0 32 32" width="32" height="32" aria-hidden="true">
          <rect x="2" y="5" width="28" height="22" rx="3" fill="#111" />
          <text
            x="16"
            y="20.5"
            textAnchor="middle"
            fill="#FFF"
            fontSize="12"
            fontWeight="700"
            fontFamily="monospace"
          >
            ex
          </text>
        </svg>
      );
    case 'rest-api':
      return (
        <svg viewBox="0 0 32 32" width="32" height="32" aria-hidden="true">
          <rect x="3" y="4" width="26" height="24" rx="3" fill="#E82E31" />
          <text
            x="16"
            y="19.5"
            textAnchor="middle"
            fill="#FFF"
            fontSize="9.5"
            fontWeight="700"
            fontFamily="monospace"
          >
            API
          </text>
        </svg>
      );
    case 'mongodb':
      return (
        <svg viewBox="0 0 32 32" width="32" height="32" aria-hidden="true">
          <path
            fill="#47A248"
            d="M16 3c0 0-6.5 6.8-6.5 14.2 0 5.4 3.4 9.1 5.8 10.3l.7 2.5h.9l.5-2.5c2.5-1.2 5.1-4.8 5.1-10.3C22.5 9.8 16 3 16 3z"
          />
          <path fill="#B8E986" d="M16 5.8v20.9c1.9-1.1 4.2-4.2 4.2-9.2 0-5.8-4.2-11.7-4.2-11.7z" opacity="0.35" />
        </svg>
      );
    case 'mongoose':
      return (
        <svg viewBox="0 0 32 32" width="32" height="32" aria-hidden="true">
          <rect x="3" y="5" width="26" height="22" rx="3" fill="#880000" />
          <path
            fill="none"
            stroke="#FFF"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M8.5 21V11l4.5 6 4.5-6v10M21 15.5c1.6 0 2.8 1.2 2.8 2.8S22.6 21 21 21"
          />
        </svg>
      );
    case 'prisma':
      return (
        <svg viewBox="0 0 32 32" width="32" height="32" aria-hidden="true">
          <path
            fill="#0C344B"
            d="M6.4 20.5L14.8 4.4c.5-.9 1.8-.9 2.3 0l8.6 17.9c.4.8 0 1.8-.9 2.1l-9.9 3.5c-.5.2-1 .1-1.4-.2l-6.8-5.5c-.6-.5-.7-1.1-.3-1.7z"
          />
          <path fill="#48BB78" d="M16.1 8.5l6.6 14-7.4 2.6L16.1 8.5z" opacity="0.9" />
        </svg>
      );
    case 'git':
      return (
        <svg viewBox="0 0 32 32" width="32" height="32" aria-hidden="true">
          <rect
            x="6.5"
            y="6.5"
            width="19"
            height="19"
            rx="2.5"
            fill="#F05032"
            transform="rotate(45 16 16)"
          />
          <circle cx="16" cy="11.5" r="1.9" fill="#FFF" />
          <circle cx="16" cy="20.5" r="1.9" fill="#FFF" />
          <circle cx="20.5" cy="16" r="1.9" fill="#FFF" />
          <path
            d="M12.5 8l3.5 3.5M16 13.4v5.2M17.2 12.7l2.2 2.2"
            stroke="#FFF"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </svg>
      );
    case 'github':
      return (
        <svg viewBox="0 0 24 24" width="30" height="30" fill="#181717" aria-hidden="true">
          <path d="M12 2C6.475 2 2 6.475 2 12a9.994 9.994 0 0 0 6.838 9.488c.5.087.687-.213.687-.476 0-.237-.013-1.024-.013-1.862-2.512.463-3.162-.612-3.362-1.175-.113-.287-.6-1.175-1.025-1.412-.35-.188-.85-.65-.013-.663.788-.012 1.35.725 1.538 1.025.9 1.512 2.337 1.087 2.912.825.088-.65.35-1.087.638-1.337-2.225-.25-4.55-1.113-4.55-4.938 0-1.087.387-1.987 1.025-2.687-.1-.25-.45-1.275.1-2.65 0 0 .837-.263 2.75 1.025a9.28 9.28 0 0 1 2.5-.338c.85 0 1.7.113 2.5.338 1.912-1.3 2.75-1.025 2.75-1.025.55 1.375.2 2.4.1 2.65.637.7 1.025 1.588 1.025 2.687 0 3.838-2.338 4.688-4.563 4.938.363.312.675.912.675 1.85 0 1.337-.013 2.412-.013 2.75 0 .262.188.575.688.475A10.005 10.005 0 0 0 22 12c0-5.525-4.475-10-10-10z" />
        </svg>
      );
    case 'vscode':
      return (
        <svg viewBox="0 0 32 32" width="32" height="32" aria-hidden="true">
          <path fill="#007ACC" d="M22.7 3.5l5.8 2.8v19.4l-5.8 2.8-12.1-11L6 21.1l-2.5-1.3V12.2L6 10.9l4.6 3.6 12.1-11z" />
          <path fill="#1F9CF0" d="M22.7 3.5v25l5.8-2.8V6.3l-5.8-2.8z" />
          <path fill="#FFF" d="M22.7 9.8L14.1 16l8.6 6.2V9.8z" opacity="0.25" />
        </svg>
      );
    case 'antigravity':
      return (
        <svg viewBox="0 0 32 32" width="32" height="32" aria-hidden="true">
          <circle cx="16" cy="16" r="13" fill="#111" />
          <ellipse
            cx="16"
            cy="16"
            rx="10"
            ry="4"
            fill="none"
            stroke="#E82E31"
            strokeWidth="1.6"
            transform="rotate(-24 16 16)"
          />
          <path
            fill="#FFF"
            d="M16 7.5l4.8 14h-2.5l-1-3.1h-2.6l-1 3.1h-2.5L16 7.5zm0 5.3l-.9 3.2h1.8L16 12.8z"
          />
        </svg>
      );
    case 'npm':
      return (
        <svg viewBox="0 0 32 32" width="32" height="32" aria-hidden="true">
          <rect x="2" y="9" width="28" height="14" rx="1.5" fill="#CB3837" />
          <path
            fill="#FFF"
            d="M6 12v8h3v-5.5h2V20h2v-8H6zm9 0v10h3v-2h3v-8h-6zm3 2.5h1.5v3H18v-3zm5-2.5v8h3v-5.5h1.5V20H29v-8h-6z"
          />
        </svg>
      );
    case 'c':
      return (
        <svg viewBox="0 0 32 32" width="32" height="32" aria-hidden="true">
          <path fill="#00599C" d="M16 2.5L4.5 9.1v13.8L16 29.5l11.5-6.6V9.1L16 2.5z" />
          <path fill="#004482" d="M16 16l11.5-6.9v13.8L16 29.5V16z" opacity="0.65" />
          <path
            fill="#FFF"
            d="M16 9.5a6.5 6.5 0 1 0 5.6 9.8l-2.6-1.5a3.5 3.5 0 1 1 0-3.6l2.6-1.5A6.5 6.5 0 0 0 16 9.5z"
          />
        </svg>
      );
    case 'python':
      return (
        <svg viewBox="0 0 32 32" width="32" height="32" aria-hidden="true">
          <path
            fill="#3776AB"
            d="M15.8 3.5c-5.4 0-5.1 2.3-5.1 2.3v2.4h5.2v.8H8.7S4.5 8.6 4.5 14s3.1 5.4 3.1 5.4h2.2v-2.6s-.1-3.1 3-3.1h5.1s2.9 0 2.9-2.8V6.3s.4-2.8-5-2.8zm-2.8 1.6a1 1 0 1 1 0 2 1 1 0 0 1 0-2z"
          />
          <path
            fill="#FFD43B"
            d="M16.2 28.5c5.4 0 5.1-2.3 5.1-2.3v-2.4h-5.2V23h7.2s4.2.4 4.2-5-3.1-5.4-3.1-5.4h-2.2v2.6s.1 3.1-3 3.1h-5.1s-2.9 0-2.9 2.8v4.6s-.4 2.8 5 2.8zm2.8-1.6a1 1 0 1 1 0-2 1 1 0 0 1 0 2z"
          />
        </svg>
      );
    case 'nextjs':
      return (
        <svg viewBox="0 0 32 32" width="32" height="32" aria-hidden="true">
          <circle cx="16" cy="16" r="13" fill="#000" />
          <path
            fill="#FFF"
            d="M11 21.5V10.5h2l8.1 11.4-1.4 1L12.8 13v8.5H11zm8.4-11h1.8v8.4l-1.8-2.5v-5.9z"
          />
        </svg>
      );
    default:
      return null;
  }
}
