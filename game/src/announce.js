// Announcement banner: the current message plus the fading event feed.
// Events are short, one line each, and never cover the flippers.
export function latestEvent(s) {
  const e = s.events[s.events.length - 1];
  return e && e.t > 0 ? e.text : '';
}

export function eventFeed(s) {
  return s.events.filter((e) => e.t > 0).slice(-3);
}
