# BuildAxis Design System

## Visual direction

BuildAxis uses a field-engineering visual language: measured grids, direct operational hierarchy, durable surfaces and restrained construction-industry color. The interface should feel closer to an on-site control room than a consumer analytics template.

## Color palette

- Concrete canvas: `#F2F5F3`
- Surface: `#FFFFFF`
- Muted surface: `#F7F9F8`
- Primary ink: `#17231D`
- Secondary ink: `#617068`
- Structural lines: `#DFE6E1`
- Brand green: `#185B46`
- Deep field green: `#17251E`
- Steel blue: `#315F82`
- Safety amber: `#B77B25`
- Critical red: `#B84A3B`

Green marks operational confidence, blue identifies analytical information, amber indicates scheduling or budget attention, and red is reserved for genuine risk.

## Typography

Use Aptos as the preferred interface face, with Segoe UI and system sans-serif fallbacks. Keep one interface family and use weight, scale and tabular numerals for hierarchy.

- Page title: 22 px, bold
- Card title: 13 px, bold
- Body/table text: 12–13 px
- Labels/meta: 10–11 px

## Layout

- Desktop navigation: 238 px fixed rail
- Header height: 64 px
- Main canvas: 32 px underlying construction grid
- Desktop content: fluid with 20 px outer gutter
- Cards: 10 px corners, hairline border and restrained shadow

## Components

Cards contain one coherent data story and use borders to separate sections. Buttons use two primary variants: brand action and neutral outline. Status uses compact semantic badges with no decorative gradients. Tables use a light header surface and tabular numbers.

## Responsive behavior

At tablet and mobile widths, the desktop rail collapses behind the mobile navigation menu. KPI grids become two columns and then one column on narrow screens. Tables remain horizontally usable inside their containers rather than forcing page overflow. Dialogs remain viewport bounded.

## Interaction

Actions have clear hover, active and keyboard focus states. Motion is limited to route/page entrances and intentional chart or dropdown transitions. Reduced-motion preferences disable decorative animation.
