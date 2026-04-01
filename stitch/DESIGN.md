# Design System Document: High-End Institutional Dental Platform

## 1. Overview & Creative North Star: "The Clinical Sanctuary"
This design system moves away from the cold, sterile aesthetic of traditional medical software toward a concept we call **The Clinical Sanctuary**. The goal is to blend institutional authority with high-end hospitality. 

We achieve a "signature" look by breaking the rigid, boxed-in grid of standard healthcare portals. Instead of using lines to organize data, we use **Tonal Layering** and **Intentional Asymmetry**. The interface should feel like a series of meticulously arranged, high-quality paper stocks or frosted glass panels, providing a sense of calm, order, and premium care.

**Core Philosophy:**
- **Authority through Typography:** Using exaggerated scale shifts between headlines and body text to create an editorial feel.
- **Organization through Space:** Using the 8.5rem (24) and 7rem (20) spacing tokens to create "breathing rooms" that lower user anxiety.
- **Trust through Texture:** Replacing flat primary colors with sophisticated teal-to-blue gradients and glassmorphism.

---

## 2. Colors & Surface Philosophy
The palette is rooted in a deep, professional teal (`primary`) and a serene sky blue (`secondary`), balanced by a sophisticated neutral scale.

### The "No-Line" Rule
**Explicit Instruction:** Designers are prohibited from using 1px solid borders to section off the UI. Containers must be defined solely through background shifts.
- To separate a sidebar from a main feed, use `surface-container-low` against a `surface` background.
- To highlight a featured patient card, use `surface-container-lowest` (pure white) on top of a `surface-container` background.

### Surface Hierarchy & Nesting
Treat the UI as a physical stack. The closer the information is to the user, the "brighter" and "cleaner" the surface becomes.
1.  **Base Layer:** `surface` (#f7f9fb) – The canvas for the entire application.
2.  **Section Layer:** `surface-container-low` (#f2f4f6) – Used for large layout blocks like side navigation or background panels.
3.  **Interaction Layer:** `surface-container-lowest` (#ffffff) – Used for the primary content cards or "active" work areas.

### The "Glass & Gradient" Rule
To elevate the brand from "standard" to "premium":
- **Signature Gradients:** Use a linear gradient from `primary` (#00647c) to `primary_container` (#007f9d) for Hero CTAs and high-impact headers. This adds depth that a flat hex code cannot achieve.
- **Glassmorphism:** For floating modals or navigation bars, use `surface_container_lowest` with an 80% opacity and a `backdrop-filter: blur(20px)`. This makes the dental platform feel modern, airy, and "light."

---

## 3. Typography: The Editorial Voice
We utilize a pairing of **Manrope** (for structural authority) and **Public Sans** (for functional clarity).

- **Display & Headlines (Manrope):** These are the "anchors." Use `display-lg` (3.5rem) for welcome screens and `headline-md` (1.75rem) for section headers. The tight kerning and geometric nature of Manrope convey precision and clinical expertise.
- **Body & Titles (Public Sans):** This is the "workhorse." `body-lg` (1rem) should be used for all patient data and clinical notes. The high x-height ensures readability even in complex medical charts.
- **Hierarchy through Contrast:** To create a signature look, never use "Middle-Grey" text. Use `on_surface` (#191c1e) for headlines and `on_surface_variant` (#414754) for secondary metadata. The high contrast creates a sharp, professional finish.

---

## 4. Elevation & Depth: Tonal Layering
Traditional shadows are often "dirty." In this system, we use **Ambient Light** and **Tonal Stacking**.

- **The Layering Principle:** Depth is achieved by placing a `surface-container-lowest` card on a `surface-container-high` section. The 4-unit hex shift provides enough contrast for the eye to perceive depth without visual clutter.
- **Ambient Shadows:** If a "floating" element (like a floating action button or a dropdown) requires a shadow, use:
    - **Color:** A 6% opacity version of `on_secondary_fixed_variant` (#38485d).
    - **Blur:** 32px to 48px (Extra-diffused).
    - **Y-Offset:** 8px.
- **The "Ghost Border" Fallback:** If accessibility requirements demand a container edge, use the `outline_variant` token at **15% opacity**. This creates a "suggestion" of a line rather than a hard boundary.

---

## 5. Components & Primitive Styling

### Buttons
- **Primary:** Linear gradient (`primary` to `primary_container`). Radius: `lg` (1rem). High-end dental software should feel "soft," not "sharp."
- **Secondary:** Surface-only with a "Ghost Border." Use `on_secondary_container` for the label.
- **Interactive States:** On hover, the primary button should shift 10% brighter; it should never turn "grey."

### Cards & Lists (The "Anti-Divider" Rule)
- **Lists:** Do not use horizontal lines between list items. Instead, use `1.4rem` (4) spacing and a subtle `surface-container-low` hover state background to define rows.
- **Cards:** Use `xl` (1.5rem) corner radius. Content should be padded with `2rem` (6) to maintain the "Ample Whitespace" requirement.

### Input Fields
- **Background:** `surface-container-highest` (#e0e3e5).
- **Active State:** No heavy border. Instead, use a 2px `primary` bottom-glow or a subtle increase in the backdrop-blur if used in a glassmorphic container.

### Signature Dental Components
- **The Treatment Timeline:** Use a vertical "Soft Path" – a thick 8px line in `surface-container-high` with `primary` nodes, rather than a thin 1px line.
- **The Clarity Chip:** For appointment status, use `secondary_container` with `on_secondary_container` text. Keep the radius `full` (9999px) for a pill-shaped, approachable look.

---

## 6. Do’s and Don’ts

### Do:
- **Do** use asymmetrical margins. For example, a 5.5rem (16) left margin and a 8.5rem (24) right margin on a hero section can create a sophisticated, editorial layout.
- **Do** use `primary_fixed_dim` (#6cd3f7) for subtle background glows behind high-quality dental imagery.
- **Do** prioritize high-quality, clinical photography with natural light over generic medical icons.

### Don’t:
- **Don’t** use a 1px solid divider. If you feel you need one, try using a `0.7rem` (2) gap of whitespace instead.
- **Don’t** use pure black (#000000). Always use `on_surface` (#191c1e) to keep the "Warm Institutional" tone.
- **Don’t** use "Sharp" corners (0px-4px). The dental experience should feel safe; use `md` (0.75rem) or higher for all interactive elements.

---

**Director’s Final Note:** 
This design system is about the *space between* the elements as much as the elements themselves. By removing lines and embracing tonal depth, we create an environment where the user feels they are in a high-end clinic, not just a database. Keep it light, keep it airy, and let the typography command the room.