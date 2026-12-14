export function DscLogoMark({ className = "h-9 w-9" }: { className?: string }) {
  return (
    <div
      className={`flex items-center justify-center rounded-xl border-2 border-black bg-white shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] ${className}`}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 40 24"
        fill="none"
        className="h-5 w-7"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M14 5L6 12L14 19"
          stroke="#4285F4"
          strokeWidth="4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M26 5L34 12L26 19"
          stroke="#0F9D58"
          strokeWidth="4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M14 19L9 14.6"
          stroke="#EA4335"
          strokeWidth="4"
          strokeLinecap="round"
        />
        <path
          d="M26 5L31 9.4"
          stroke="#FBBC04"
          strokeWidth="4"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}
