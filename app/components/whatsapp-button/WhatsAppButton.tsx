import { site } from "@/data/content";

export default function WhatsAppButton() {
    return (
        <a href={`https://wa.me/${site.whatsapp}?text=${encodeURIComponent("Hi, I'd like to start a project.")}`} target="_blank" rel="noopener" aria-label="Chat on WhatsApp" 
          className="fixed bottom-5 right-5 z-50 grid size-14 place-items-center rounded-full bg-[#25d366] text-white shadow-xl">
          <svg viewBox="0 0 24 24" className="size-7" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden><path d="M3 21l1.7-5A9 9 0 1 1 8 19.3z" /><path d="M9 8c0 4 3 7 7 7l1-2-2.500-1-1 1c-1.500-.5-2.500-1.500-3-3l1-1-1-2z" /></svg>
        </a>
    );
}
