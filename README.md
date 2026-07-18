# IntruX Frontend — FE Dev 2 (Live Dashboard & Feeds)

Day 1–2 scaffold, built against the single-camera architecture doc.

## What's here

- Next.js 16 App Router + TypeScript + Tailwind v4
- Dashboard shell: `Sidebar`, `Navbar`, protected `(dashboard)` layout
- Single-camera view: `CameraView` + `MjpegPlayer` with auto-reconnect
- Camera status badge (all 5 states)
- Zustand stores: `useCameraStore`, `useIncidentStore`, `useSessionStore`
- Supabase Realtime wiring for incidents (`useRealtimeIncidents`)
- Live alert sidebar (`AlertPanel`) with slide-in cards
- A minimal login page so the dashboard has something to sit behind

This was built in an environment without internet access to npm, so
`node_modules` isn't included — you'll install for real on your machine.

## Run it

```bash
npm install
cp .env.local.example .env.local
# fill in .env.local with your real Supabase/Firebase/API values
npm run dev
```

Open http://localhost:3000 — it'll redirect to `/login` since there's no
session yet. Once Supabase Auth is wired up on the backend side, sign in
and you'll land on the dashboard.

## What's deliberately not built yet (later days in the sprint plan)

- Camera settings form (`CameraForm.tsx`) — Day-2 follow-up
- Zone drawing page (Leaflet) — owned by FE Dev 1
- Incident history page / evidence viewer — owned by FE Dev 3
- Firebase push notification wiring (`lib/firebase/messaging.ts`)
- Loading/error/empty polish pass — Day 9
- Responsive tuning pass — Day 9

## Notes for whoever picks this up

- `CameraView` was named (not `CameraGrid`) on purpose — see the scope
  note in the architecture doc. If a second camera gets added later,
  this is the file to generalize into a grid.
- `NEXT_PUBLIC_CAMERA_ID` is a placeholder until the backend exposes a
  "my camera" endpoint — right now the dashboard fetches by a fixed ID
  from env.
