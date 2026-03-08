# Task: Implement Figma Design Style System

## Goal
Implement the **design style system** from the Figma file into the project.

This task is **not** about building pages or recreating layouts.
It is only about extracting and applying the reusable visual styling foundation used across the design.

---

## Scope
Use the Figma file as the single source of truth for styling decisions and create a reusable style system for the application.

Focus on identifying and implementing:

- Color palette
- Typography scale
- Font weights
- Line heights
- Letter spacing
- Spacing scale
- Border radius tokens
- Shadows
- Border styles
- Opacity values
- Container widths
- Breakpoints
- Button variants
- Input styles
- Card styles
- Surface/background styles
- State styles:
  - hover
  - focus
  - active
  - disabled
- Icon sizing conventions
- Tag / badge styles
- Link styles
- Outline styles
- Elevation levels
- Transition defaults

---

## Out of Scope
Do **not** implement any full page, screen, or business logic.

Do **not**:
- build views
- create page layouts from Figma
- implement routes
- add API integration
- create mock data flows
- reproduce full screens

Only create the reusable styling foundation and shared UI primitives if needed.

---

## Requirements

### 1. Analyze Figma styles
Inspect the Figma file and extract the reusable visual rules used across the design system.

Identify:
- primary brand colors
- secondary/supporting colors
- neutral colors
- semantic colors:
  - success
  - warning
  - error
  - info
- typography hierarchy
- spacing rhythm
- radius patterns
- shadow levels
- border usage
- common component styling patterns

---

### 2. Create design tokens
Translate the extracted Figma styles into project-friendly tokens.

Create tokens for:
- colors
- typography
- spacing
- radius
- shadows
- borders
- transitions
- z-index if needed
- breakpoints if needed

Prefer reusable naming, for example:
- `primary`
- `secondary`
- `surface`
- `surface-muted`
- `text-primary`
- `text-secondary`
- `border-default`
- `radius-sm`
- `radius-md`
- `radius-lg`
- `shadow-sm`
- `shadow-md`

Avoid names tied to specific pages like:
- `dashboard-blue`
- `pricing-title-color`

---

### 3. Implement the style foundation in the project
Apply the extracted styles into the project styling structure.

Depending on the project stack, implement them in the correct place:
- Tailwind config / theme extension
- global CSS variables
- SCSS variables
- design token files
- shared component classes
- utility classes

Keep the implementation scalable and maintainable.

---

### 4. Create reusable style variants
Create styling variants for shared UI primitives based on the Figma style language.

Include at minimum:

#### Buttons
- primary button
- secondary button
- outline button
- ghost button
- destructive button if present in Figma

For each button variant, define:
- background
- text color
- border
- hover state
- focus state
- active state
- disabled state
- size variants if visible in Figma

#### Inputs
- default input
- focused input
- disabled input
- error input
- placeholder styling

#### Cards / surfaces
- default card
- elevated card
- muted surface
- bordered surface

#### Badges / tags
- primary
- neutral
- success
- warning
- error if applicable

---

### 5. Keep implementation generic
Do not hardcode styles for specific screens.

Everything should be reusable across the system.

The result should make it easy for future pages to be built using the new style tokens and shared variants.

---

### 6. Match Figma accurately
The implementation should reflect the Figma style direction as closely as possible, especially for:
- colors
- type scale
- spacing
- corner radius
- shadows
- button appearance
- field appearance
- surface layering

Do not invent a new visual language.
Follow the Figma file.

---

### 7. Document what was extracted
Provide a short summary of the style system found in Figma.

Include:
- main colors
- typography roles
- spacing logic
- button variants
- main surfaces
- notable styling rules

This documentation should help future development stay visually consistent.

---

## Deliverables

### Required
- reusable design tokens extracted from Figma
- global style foundation added to the project
- button variants
- input variants
- surface/card variants
- badge/tag variants if present
- short documentation of the style system

### Optional
- example preview/demo component showing the style primitives
- a small style showcase page if useful for validation

---

## Implementation Rules
- Do not implement full pages
- Do not recreate complete Figma screens
- Do not add business logic
- Do not add unnecessary dependencies unless required
- Reuse existing project conventions
- Follow current codebase structure and naming patterns
- Keep styles clean, scalable, and easy to maintain

---

## Expected Outcome
After this task is complete, the project should have a reusable styling system based on the Figma file, so that future pages can be implemented consistently without re-deciding visual styles each time.

---

## Instruction for the AI / Developer
Read the Figma file and extract only the **styling system**, not the page implementations.

Then:
1. identify reusable design tokens
2. implement them in the project styling architecture
3. create reusable variants for shared UI elements
4. keep everything generic and scalable
5. document the extracted style rules

Do not build pages.
Do not replicate full layouts.
Only implement the visual design foundation.