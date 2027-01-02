# Christmas at the chateau

A one-page invitation for Christmas at the Chateau Holiday Party in Seattle. The last one was on Saturday, December 5, 2026.

From the morning after the party the page thanks guests by itself: the RSVP, countdown, address, directions and dress code go away, and the gallery, menu and games stay.

## Plan the next one

1. In [`src/config/event.ts`](src/config/event.ts), change `partyStart` and `time`. The page, countdown, calendar file, share picture and search results all follow. `npm test` fails if the two disagree.
2. Paste the new `partifulUrl`, and check the garage rates and hours in `parkingSections`.
3. Replace the two menu pictures in `public/menu/`, which have last year's date printed on them.

## Edit the details

Everything a guest can read lives in [`src/config/event.ts`](src/config/event.ts). Change a value, save, and refresh.

| Field | What guests see | When you edit it |
| --- | --- | --- |
| `time` | Shows **Time coming soon** | The time is printed under the date |
| `partifulUrl` | Shows **Invite link coming soon** and is not a link | A full `https://` Partiful URL becomes the RSVP button |
| `room` | Hidden. The room is not known yet, so nothing is shown | The room line appears under the address |
| `activities` | The invite blurb under What to expect | The party description |
| `expectCards` | The icon cards | Food, desserts, drinks, dancing, photo booth, surprise |
| `credits` | “by …” on a matching card, and the Thank you list | First names only. `cardId` attaches a credit to a card |
| `showGames` | `false` hides the Party Games tab | The games live on `/games`, not the home page |
| `dressCode` | Shown under Dress code | The attire note |
| `showLookbook` | `false` hides the Lookbook link and section | Turn the section off without deleting the looks |
| `lookbook` | For him and For her groups | Each look’s title, one-line description, and swatches |
| `lookbookDo` and `lookbookSkip` | The Do / Skip list | Keep it consistent with the dress code |
| `adultsOnlyLabel` and `adultsOnlyNote` | The adults-only callout | Who the party is for |
| `partyStart` | The date, the start time and the time zone, on a 24-hour clock in Pacific time | `0` and `0` count down to the start of the day |
| `afterHeading` and `afterNote` | Hidden until the morning after | The thank-you |
| `addressLine` and `mapUrl` | The directions card | The street address and Google Maps link |
| `entranceNote` | The Where block, Directions, calendar, and entrance/parking questions | Where guests enter |
| `gallery` | Empty until photos are added | One entry per photo, with alt text |

Leave `partyStart.timeZone` as `America/Los_Angeles`. Do not add guest names.

## Party Games

Games, icebreakers, and photo booth directions are on the [Party Games](/games) tab, not the home page. The lookbook stays on the invitation. The game list is in [`src/config/party-games.ts`](src/config/party-games.ts). Icebreakers are in [`src/config/icebreakers.ts`](src/config/icebreakers.ts).

## Photo Booth

`/booth` takes three photos with a countdown, or frames photos a guest already has, as a strip or a postcard with the crest, title, date and hashtag from `event.ts`. Everything happens on the guest's phone; nothing is uploaded. The words on the page are in [`src/config/photo-booth.ts`](src/config/photo-booth.ts).

## Site URL

Share tags need an absolute site URL. Set `NEXT_PUBLIC_SITE_URL` to the public `https://` origin, with no path, once a domain exists. If that variable is unset, the build uses `VERCEL_PROJECT_PRODUCTION_URL`, then `VERCEL_URL`. A production build does not fall back to localhost, and this project does not invent a domain.

While `time` is empty, **Add to calendar** downloads an all-day event. When you fill in `time`, also set the hour and minute in `partyStart`. The file then starts at that Pacific time and does not invent an end time.

## Add photos

There are no photos yet. Do not drop in stock or generated images.

1. Save each picture in `public/gallery/`.
2. Add it to the `gallery` list in `src/config/event.ts`:

```ts
{
  src: "/gallery/booth-1.jpg",
  alt: "Describe who or what is in the photo",
  width: 1200,
  height: 1600,
}
```

`alt` is required. `width` and `height` are the file’s pixel size. An empty list shows “Photos from the night will appear here.” The grid opens a lightbox with arrow keys, Escape, and swipe.

`partifulUrl` is used only when it is a full `http://` or `https://` URL. Any other value keeps the coming-soon line, so a half-written link never becomes a broken button.

## Run it locally

```bash
npm install
npm run dev
```

The dev server listens on port **4721**. Open [http://127.0.0.1:4721](http://127.0.0.1:4721).

```bash
npm test
npm run lint
npm run build
```

## Deploy on Vercel

This is a standard Next.js app. Vercel detects it with no config file and no environment variables.

1. Push this project to a Git repository Vercel can read.
2. In the Vercel dashboard, choose **Add New… → Project** and import that repository.
3. Leave the framework preset as **Next.js**. The build command is `next build`. Do not set an output directory.
4. Deploy.

From this folder, after `npx vercel login`, `npx vercel` creates a preview and `npx vercel --prod` deploys production.

The display typeface is Cormorant Garamond, licensed under the SIL Open Font License. See [`src/fonts/OFL.txt`](src/fonts/OFL.txt).
