import { announcement } from "../content/site.js";

// Slim banner pinned above the header. Renders only when the owner turns it on
// in the dashboard (Site Info → Announcement). Height is ANNOUNCEMENT_H so the
// header and hero can offset for it.
export const ANNOUNCEMENT_H = 40; // px

export default function AnnouncementBar() {
  if (!announcement?.enabled || !announcement.text) return null;

  const hasLink = announcement.linkUrl && announcement.linkLabel;

  return (
    <div
      className="fixed inset-x-0 top-0 z-[60] flex items-center justify-center gap-3 bg-chili px-4 text-center text-sm font-medium text-cream"
      style={{ height: ANNOUNCEMENT_H }}
    >
      <span className="truncate">{announcement.text}</span>
      {hasLink && (
        <a
          href={announcement.linkUrl}
          className="shrink-0 font-semibold underline underline-offset-2 hover:text-turmeric"
        >
          {announcement.linkLabel}
        </a>
      )}
    </div>
  );
}
