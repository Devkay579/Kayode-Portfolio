# Kayode Ogbetah — Portfolio

My personal portfolio: who I am, where I've worked, and the projects I've
built and shipped.

## Projects

Each project opens into its own "realm", a case-study page styled like the
product itself rather than a shared template.

| Project | What it is | Realm |
| --- | --- | --- |
| Ghost Code | Psychological memory game with server-side scoring and a leaderboard | `/realm/ghost` |
| Price Pulse | Crowdsourced price tracker covering 15 Nigerian states | `/realm/price` |
| UpNorth Treats | Online store with Paystack checkout | `/realm/upnorth` |
| Alafia Suites | Hotel booking site with an admin dashboard | `/realm/port2` |
| The Nail Hive | Salon booking site | `/realm/nailhive` |
| Aletan Folaranmi | Portfolio website for a professional | `/realm/port1` |

## Stack

- React 19 + TypeScript, built with Vite
- Tailwind CSS
- Framer Motion for animation
- React Router for the realm pages

## Structure

```
src/
  components/
    sections/   Home page sections: Hero, About, Experience, Projects, Skills, Education, Contact
    realms/     One file per project, plus RealmLayout and realmThemes (per-project skins)
    layout/     Navbar and Footer
    ui/         Shared pieces: cursor, particles, headings, progress bars
public/projects/  Project screenshots
```

To add a project, create a realm file with its data, pick or add a skin in
`realmThemes.ts`, and register the route in `App.tsx`.

## Running locally

```bash
npm install
npm run dev      # start the dev server
npm run build    # type-check and build for production
```

Deployed on Vercel.
