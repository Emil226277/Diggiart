function formatIcsDate(date: Date) {
  return date.toISOString().replace(/[-:]/g, "").split(".")[0] + "Z";
}

function escapeIcsText(text: string) {
  return text.replace(/[\\,;]/g, (match) => `\\${match}`).replace(/\n/g, "\\n");
}

export function buildInvitationIcs({
  title,
  description,
  location,
  startDate,
  durationHours = 4,
}: {
  title: string;
  description?: string;
  location?: string;
  startDate: Date;
  durationHours?: number;
}) {
  const endDate = new Date(startDate.getTime() + durationHours * 60 * 60 * 1000);

  const lines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Diggiart//Wedding Invitation//TR",
    "CALSCALE:GREGORIAN",
    "BEGIN:VEVENT",
    `UID:${crypto.randomUUID()}@diggiart`,
    `DTSTAMP:${formatIcsDate(new Date())}`,
    `DTSTART:${formatIcsDate(startDate)}`,
    `DTEND:${formatIcsDate(endDate)}`,
    `SUMMARY:${escapeIcsText(title)}`,
    description ? `DESCRIPTION:${escapeIcsText(description)}` : undefined,
    location ? `LOCATION:${escapeIcsText(location)}` : undefined,
    "END:VEVENT",
    "END:VCALENDAR",
  ].filter(Boolean);

  return lines.join("\r\n");
}

export function buildGoogleCalendarUrl({
  title,
  description,
  location,
  startDate,
  durationHours = 4,
}: {
  title: string;
  description?: string;
  location?: string;
  startDate: Date;
  durationHours?: number;
}) {
  const endDate = new Date(startDate.getTime() + durationHours * 60 * 60 * 1000);
  const toGoogleDate = (d: Date) => d.toISOString().replace(/[-:]/g, "").split(".")[0] + "Z";

  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: title,
    dates: `${toGoogleDate(startDate)}/${toGoogleDate(endDate)}`,
    details: description ?? "",
    location: location ?? "",
  });

  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}
