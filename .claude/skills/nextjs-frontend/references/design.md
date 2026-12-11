# Visual design

Adapted from the frontend-design skill. For new pages, new projects and redesigns.

## When it applies

- **Feature in an existing UI:** match the current colors, type, spacing and components. Do not restyle anything else.
- **New page, new project or redesign:** follow the process below.
- A direction given by the user or an existing brand always wins.

## Plan before code

1. Name the subject, the audience and the page's main job. If unclear, state your assumption.
2. Write a short plan: 4 to 6 named hex colors, one or two typefaces with their roles, the layout, and the one element that should be memorable.
3. Check it: would you produce the same plan for any similar page? If so, revise what is generic.
4. Then build. Show the plan, but do not wait for approval unless asked.

Put colors and fonts in the Tailwind `@theme` block and use those tokens. Load fonts with `next/font`.

## Match the type of project

| Project                   | Priority                                                                        |
| ------------------------- | ------------------------------------------------------------------------------- |
| Landing and marketing     | A distinct identity and a strong first screen built from the product itself     |
| E-commerce                | Products, prices and the buy action are clear; the brand stays out of their way |
| Booking and business apps | The main task takes few steps and is easy to scan                               |
| Dashboards and admin      | Calm, dense and consistent; clarity over decoration                             |

## Principles

- Open with what is most characteristic of the subject: a headline, an image or a working demo.
- Use a clear type scale and keep text lines under about 80 characters.
- Borders, numbers, dividers and labels must carry information. Number things only when they are a sequence.
- Spend boldness in one place and keep the rest quiet.
- Use motion sparingly, to show what changed or to draw attention once. Respect `prefers-reduced-motion`.

## Signs of a templated design

Avoid these unless the brief asks for them:

- Cream background, serif headline and terracotta accent
- Near-black background with one neon accent
- Identical rounded cards with the same soft shadow everywhere, or decorative gradients
- Small all-caps labels above every heading
- One word in a headline picked out in italic or another color
- Fade-in on every section and hover effects on every card
- Arrows added to link and button text

## Interface text

- Use the user's words, not the system's. Plain verbs, sentence case, no filler.
- Buttons say what happens ("Save changes"), and the action keeps that name afterwards ("Changes saved").
- Errors say what went wrong and how to fix it. Empty states say what to do next.

## Review

Check the page on a phone width and a desktop width, with keyboard focus and contrast. Take screenshots if the environment allows, and remove anything that does not serve the page.
