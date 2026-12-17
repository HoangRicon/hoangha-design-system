import { Icon, Tone } from ".";
/** Biểu tượng sản phẩm hai tông, dùng màu ngữ nghĩa của thẻ. */
export function ProductIcon({ icon, tone }: { icon: string; tone: Tone }) {
  const shapes: Record<string, React.ReactNode> = {
    "bxs-cube": (
      <>
        <path opacity=".3" d="M12 0 23 6 12 12 1 6Z" />
        <path opacity=".55" d="M1 6 12 12V24L1 18Z" />
        <path d="M23 6 12 12V24L23 18Z" />
      </>
    ),
    mobile: (
      <>
        <rect x="4" y="1" width="16" height="22" rx="3" opacity=".32" />
        <circle cx="12" cy="18" r="1.1" />
      </>
    ),
    "mobile-alt": (
      <g transform="rotate(-45 12 12)">
        <rect x="4" y="1" width="16" height="22" rx="3" opacity=".28" />
        <rect x="8" y="1" width="8" height="2" rx="1" />
        <rect x="8" y="21" width="8" height="2" rx="1" />
        <circle cx="12" cy="16" r="1" />
      </g>
    ),
    "time-five": (
      <>
        <path d="M7 6 8 2Q8 1 9 1H15Q16 1 16 2L17 6ZM7 18 8 22Q8 23 9 23H15Q16 23 16 22L17 18Z" />
        <circle cx="12" cy="12" r="7" opacity=".3" />
      </>
    ),
    time: (
      <>
        <rect x="7" y="1" width="10" height="22" rx="2" opacity=".35" />
        <rect x="5.5" y="6" width="13" height="12" rx="2" />
      </>
    ),
    "log-out": (
      <>
        <rect x="2" y="1" width="15" height="22" rx="2" opacity=".3" />
        <path
          d="M12 12H21M19 9.5 21.5 12 19 14.5"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          fill="none"
        />
      </>
    ),
    laptop: (
      <>
        <rect x="3.5" y="3.5" width="17" height="15" rx="3" opacity=".28" />
        <rect x="1.5" y="14.5" width="21" height="6" rx="2" />
      </>
    ),
    desktop: (
      <>
        <rect x=".5" y=".5" width="23" height="18" rx="3" opacity=".5" />
        <path d="M1 13H23V16Q23 19 20 19H4Q1 19 1 16Z" />
        <rect x="6" y="18" width="12" height="5" rx="2" opacity=".5" />
      </>
    ),
  };
  return (
    <span className="tile product-icon" data-tone={tone}>
      {shapes[icon] ? (
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden
        >
          {shapes[icon]}
        </svg>
      ) : (
        <Icon name={icon} />
      )}
    </span>
  );
}
