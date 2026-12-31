# Mumin Ventures

**An open invitation to registered mosques around the world, and a waqf dedicated to equipping them.**

Mumin Ventures is a waqf (Islamic endowment) that helps mosques and Islamic institutes
serve their communities better. We provide tools, software and consultancy so a mosque
can run community schools, mobilise blood donation campaigns, manage events and finances,
announce janaza prayers quickly, and support members in starting businesses that lift up
the poor and needy.

Underneath all of it is one long-term aim: **guiding mosques towards building a
sustainable model** that moves them off dependence on donations, so they can plan for
decades rather than for the next appeal.

We are starting in **Australia** and expanding to other countries as mosques join.

---

## Who this is for

- Mosques recognised or registered with their national or state authorities
- Islamic institutes, madrasahs and community schools attached to a mosque
- Not-for-profits and other places of worship seeking consultancy
- Mosque committees, treasurers, imams, youth coordinators and volunteers

## What we offer

### 1. Grants guidance for community schools
Practical help finding, applying for and acquitting government and philanthropic grants
for weekend schools, tutoring programs and youth education run from the mosque.

### 2. Blood donation campaigns
A ready-to-run kit for mosques to host or join blood donation drives with national blood
services, including scheduling, volunteer roles and community messaging.

### 3. Software and websites for mosques and Muslims
Every tool and website we build for mosques and the Muslim community lives under
Mumin Ventures and is offered free to participating mosques:

| Project | Purpose |
|---|---|
| [miqah.app](https://miqah.app) | Prayer times and mosque discovery |
| [ramadanstrivers.com](https://ramadanstrivers.com) | Ramadan goal-setting and community challenges |
| [rijalalfajr.com](https://rijalalfajr.com) | Fajr attendance and brotherhood accountability |
| [Akhirah](https://akhirah-inky.vercel.app) (soon [akhirah.org](https://akhirah.org)) | Illustrated, multilingual walkthrough of the journey after death, with quizzes, works offline |
| Mosque Event Manager | Plan, publish and run mosque events and programs |
| Expense Tracker | Simple, transparent bookkeeping for mosque committees |
| Janaza Announcement Program | Notify the community of a janaza within minutes |

New tools are added here as they are built. See [docs/programs.md](docs/programs.md) for
details on each.

### 4. Business support for the poor and needy
Mentoring, seed support and tooling to help community members start and establish small
businesses, with a focus on lifting families out of hardship.

### 5. Consultancy for not-for-profits and places of worship
Advisory services for mosques, Islamic organisations, other not-for-profits and places of
worship: governance, compliance, financial management, fundraising strategy, digital
systems and program design.

### 6. A sustainable model beyond donations
We work with each mosque to build income that does not depend on the next appeal:
endowed (waqf) assets, property and rental income, social enterprises, fee-for-service
programs and reserves. The goal is a mosque that funds its own operations and uses
donations for growth, not survival.

## Rollout

| Phase | Scope |
|---|---|
| Phase 1 | Australia: onboard founding mosques, launch grants guidance, blood drives, consultancy and core software; pilot the sustainability model with founding mosques |
| Phase 2 | Expand to additional countries through partner mosques |
| Phase 3 | Open the full toolset and playbooks to any registered mosque worldwide |

## Repository layout

```
site/        The website as plain static files (deploy anywhere, no build step on the host)
src/         Page content (src/pages) and the shared header, footer and icons (src/partials)
build.py     Assembles src/ into site/*.html
docs/        Program descriptions, onboarding and roadmap
```

The site has seven pages: Home, About, Programs, Software, Beyond donations,
Consultancy and Join. To change a page, edit its file in `src/pages`, then run:

```bash
python3 build.py
```

Styles live in `site/css/site.css` and scripts in `site/js/site.js`. Commit the
regenerated files in `site/` along with your change.

## Get involved

- **Mosques:** see [docs/onboarding.md](docs/onboarding.md) to register interest.
- **Volunteers and developers:** open an issue describing how you would like to help.
- **Donors and waqf contributors:** contact details will be published here once finalised.

## Licence

To be decided. Software projects listed above carry their own licences in their own repositories.
