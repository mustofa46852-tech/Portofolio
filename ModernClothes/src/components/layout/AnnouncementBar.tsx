import { ANNOUNCEMENT } from "../../config/content";

export function AnnouncementBar() {
  return (
    <div className="bg-brand-gradient px-4 py-2 text-center text-xs font-medium tracking-wide text-white">
      <p>{ANNOUNCEMENT}</p>
    </div>
  );
}
