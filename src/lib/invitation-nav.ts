export type InvitationNavLink = {
  href: string;
  label: string;
  /** Shorter label for narrow screens, when the full label would overflow. */
  shortLabel?: string;
  /** The section is only on the page at one time: until the party, or after it. */
  shown?: "before" | "after";
};

export function invitationNavLinks(options: {
  showLookbook: boolean;
  showGames: boolean;
  showMenu?: boolean;
  /** Hide the Gallery link when there are no photos yet. */
  showGallery?: boolean;
  /** Prefix same-page hashes, e.g. "/" so a hash becomes "/#lookbook". */
  homePrefix?: string;
}): InvitationNavLink[] {
  const home = options.homePrefix ?? "";
  const hash = (id: string) => `${home}#${id}`;

  return [
    { href: hash("expect-heading"), label: "What to expect", shortLabel: "Expect", shown: "before" },
    ...(options.showMenu ? [{ href: hash("menu"), label: "Menu" }] : []),
    { href: hash("travel-heading"), label: "Directions", shown: "before" },
    ...(options.showLookbook
      ? [{ href: hash("lookbook"), label: "Lookbook", shown: "before" as const }]
      : []),
    ...(options.showGames
      ? [{ href: "/games", label: "Party Games", shortLabel: "Games" }]
      : []),
    { href: "/booth", label: "Photo Booth", shortLabel: "Booth" },
    {
      href: hash("gallery-heading"),
      label: "Gallery",
      // An empty gallery is only worth a visit once there could be photos.
      ...(options.showGallery ? {} : { shown: "after" as const }),
    },
    { href: hash("faq-heading"), label: "Questions", shortLabel: "FAQ", shown: "before" },
  ];
}
