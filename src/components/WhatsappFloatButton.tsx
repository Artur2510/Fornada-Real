import { buildWhatsappLink } from "../utils/whatsapp";

const DEFAULT_MESSAGE =
  "Olá! Vim pelo site da Fornada Real e gostaria de saber mais sobre os biscoitos para revenda.";

export function WhatsappFloatButton() {
  return (
    <a
      href={buildWhatsappLink(DEFAULT_MESSAGE)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Falar no WhatsApp"
      className="fixed bottom-5 right-5 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg shadow-black/30 transition-transform hover:scale-105"
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        fill="currentColor"
        className="h-7 w-7"
      >
        <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.9 9.9 0 0 0 4.74 1.21h.01c5.46 0 9.91-4.45 9.91-9.91C21.96 6.45 17.5 2 12.04 2Zm5.8 14.13c-.24.68-1.4 1.3-1.93 1.38-.5.08-1.12.11-1.8-.11-.42-.13-.96-.31-1.65-.6-2.9-1.25-4.79-4.17-4.94-4.37-.15-.2-1.18-1.57-1.18-3 0-1.42.75-2.12 1.02-2.41.27-.29.58-.36.78-.36.2 0 .39 0 .56.01.18.01.42-.07.65.5.24.58.82 2 .89 2.14.07.15.11.32.02.52-.09.2-.14.32-.27.5-.14.18-.29.4-.41.53-.14.15-.28.31-.12.6.16.29.71 1.17 1.53 1.89 1.05.93 1.94 1.22 2.23 1.36.29.14.46.12.63-.07.17-.2.71-.83.9-1.11.19-.29.38-.24.63-.14.26.09 1.66.78 1.94.93.29.14.48.21.55.33.07.13.07.72-.17 1.4Z" />
      </svg>
    </a>
  );
}
