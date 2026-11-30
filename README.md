# Christmas at the chateau

A one-page invitation for Kyle's holiday party on Saturday, December 5, 2026 at Greenlake Village in Seattle.

## Edit the details

Everything a guest can read lives in [`src/config/event.ts`](src/config/event.ts). Change a value, save, and refresh.

| Field | What guests see | When you edit it |
| --- | --- | --- |
| `time` | Shows **Time coming soon** | The time is printed under the date |
| `partifulUrl` | Shows **Invite link coming soon** and is not a link | A full `https://` Partiful URL becomes the RSVP button |
| `room` | Hidden. The room is not known yet, so nothing is shown | The room line appears under the address |
| `activities` | The “What to expect” line | Food, drinks, music, games, and the rest of the plan |
| `dressCode` | Shown under Dress code | The attire note |
| `adultsOnlyLabel` and `adultsOnlyNote` | The adults-only callout | Who the party is for |
| `countdown.hour` and `countdown.minute` | `0` and `0` count down to the start of December 5 | Set a 24-hour clock time in Pacific time, such as `19` and `30` for 7:30 p.m. |

Leave `countdown.timeZone` as `America/Los_Angeles`. Do not add guest names.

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
