import { STORE_CONFIG } from "@/config/store";

export function AnnouncementBar() {
  return (
    <div
      className="bg-[#053717] text-[#ebd09d] w-full py-2.5 px-4"
      role="region"
      aria-label="Store announcements"
    >
      <div className="max-w-[1320px] mx-auto flex flex-col md:flex-row items-center justify-center gap-1 md:gap-10 text-center text-[10px] md:text-[11px] font-normal tracking-[0.18em] md:tracking-[0.28em] uppercase">
        {STORE_CONFIG.announcementItems.map((item) => (
          <span key={item}>{item}</span>
        ))}
      </div>
    </div>
  );
}
