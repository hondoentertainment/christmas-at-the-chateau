export type InvitationNavLink = {
  href: string;
  label: string;
  /** Shorter label for narrow screens, when the full label would overflow. */
  shortLabel?: string;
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
    { href: hash("expect-heading"), label: "What to expect", shortLabel: "Expect" },
    ...(options.showMenu ? [{ href: hash("menu"), label: "Menu" }] : []),
    { href: hash("travel-heading"), label: "Directions" },
    ...(options.showLookbook
      ? [{ href: hash("lookbook"), label: "Lookbook" }]
      : []),
    ...(options.showGames
      ? [{ href: "/games", label: "Party Games", shortLabel: "Games" }]
      : []),
    ...(options.showGallery
      ? [{ href: hash("gallery-heading"), label: "Gallery" }]
      : []),
    { href: hash("faq-heading"), label: "Questions", shortLabel: "FAQ" },
  ];
}
