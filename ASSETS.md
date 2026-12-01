# Asset manifest


- Creative Director specialized in luxury architecture and industrial brands.
- Senior UI/UX Designer.
- Senior Frontend Engineer.
- WebGL / Three.js Developer.
- GSAP Motion Designer.
- Technical SEO and Performance Specialist.
- Digital Product Strategist focused on B2B conversion.

Your mission is to design and develop a premium, immersive, high-performance website prototype for **RUIPEDRA – World of Natural Stone, S.A.**, a Portuguese natural stone extraction, processing and commercialisation company.

This is not a generic corporate website redesign. It is an independent digital experience concept intended to demonstrate how the company's digital presence could evolve.

Official references to investigate:

- Current website: https://www.ruipedra.pt/
- Google Maps business profile: https://www.google.com/maps/place/Ruipedra+-+World+Of+Natural+Stone,+S.A/
- Visual reference: http://saaalandingpages.com/
- Visual and creative reference: https://netpilotsites.com/?r=tiktok#contact

Use these references to understand the company and the desired quality level. Do not copy their layouts, code, assets or visual identity.

---

# 1. CREATIVE DIRECTION

Project concept:

**RUIPEDRA — THE NATURE OF STONE.**

Creative direction: HYBRID.

Combine three visual languages:

1. Cinematic luxury architecture.
2. Minimal editorial design.
3. Precision-oriented industrial presentation.

The result must feel like a premium international architectural materials brand, not a generic stone supplier template.

### Visual identity

Use a refined palette inspired by natural stone:

- Warm limestone.
- Sand beige.
- Ivory.
- Graphite.
- Deep charcoal.
- Subtle bronze or muted gold accents.

Avoid excessive gold, gradients everywhere, generic corporate blue, excessive rounded cards and unnecessary decorative elements.

Typography should combine:

- A refined editorial serif for selected headlines.
- A clean modern sans-serif for navigation, product data and body text.
- Large, carefully composed typography.
- Strong visual hierarchy.
- Generous whitespace.

Use high-quality photography and material textures as the main design elements.

The interface must feel expensive because of its composition, imagery, rhythm, typography and interactions — not because of excessive effects.

---

# 2. EXPERIENCE OBJECTIVES

The website must serve several audiences:

- Architects.
- Architecture studios.
- Construction companies.
- Interior designers.
- Stone distributors.
- Importers and international buyers.
- Developers and commercial partners.

A visitor should quickly understand:

- What RUIPEDRA produces.
- Which natural stones are available.
- Where the materials originate.
- How the company transforms the stone.
- What types of projects the materials can serve.
- How to request technical information or a commercial quotation.

The experience must balance visual impact with fast access to information.

Do not make the user scroll through a long animation just to find the catalogue or contact details.

Always keep important navigation and conversion paths accessible.

---

# 3. TECHNICAL STACK

Use the following architecture, choosing compatible stable releases:

- Next.js with App Router.
- React.
- TypeScript.
- Tailwind CSS.
- GSAP.
- GSAP ScrollTrigger.
- Three.js.
- React Three Fiber when it adds real value.
- Drei only when useful.
- Lucide icons.
- ESLint.
- Git-ready project structure.

Use server components by default. Use client components only where interaction, animation or browser functionality requires them.

Avoid unnecessary dependencies.

Do not build an oversized architecture for a prototype.

The project must be organized so that a future phase can integrate:

- A headless CMS such as Payload CMS.
- PostgreSQL.
- Product and project management.
- Lead management.
- CRM or ERP integrations.

Do not implement these production systems in this phase.

---

# 4. WEBSITE STRUCTURE

Create a multi-page experience with the following routes:

- /
- /materials
- /materials/[slug]
- /projects
- /production
- /innovation
- /about
- /contact

All pages must share a consistent design system, navigation, footer and interaction language.

Prioritize the homepage, material catalogue and individual material page.

The remaining pages must be functional and visually coherent, not empty placeholders.

---

# 5. HOMEPAGE — CINEMATIC EXPERIENCE

The homepage is the most important part of the presentation.

It must make a strong impression in the first few seconds.

## Section 01 — Hero

Create a cinematic, full-screen hero.

Visual direction:

- Full-screen architectural or quarry video.
- Darkened overlay only where necessary for text contrast.
- Oversized editorial typography.
- Minimal navigation.
- Elegant entrance animation.
- Subtle scroll indicator.

Main headline:

"THE NATURE OF STONE."

Supporting message:

"From the origin of natural stone to the architecture of tomorrow."

Primary CTA:

"EXPLORE OUR MATERIALS"

Secondary CTA:

"DISCOVER RUIPEDRA"

The hero should have a carefully controlled composition.

The title may overlap the image using CSS blend modes where visually appropriate.

Use a cinematic video if a real, authorized asset is available.

If no suitable video exists, create a high-quality static-image experience with subtle motion and a clear local asset replacement point.

Do not use an unrelated stock video and present it as actual RUIPEDRA footage.

## Section 02 — The Origin

Create an immersive scroll-driven section.

Narrative:

"Every stone has a beginning."

Visual direction:

- Quarry photography.
- Large editorial text.
- Gradual image movement.
- Subtle parallax.
- Controlled transitions.
- Large-scale composition.

Use GSAP ScrollTrigger to connect text and image transitions to scroll progress.

The experience should suggest the scale and geological character of natural stone.

## Section 03 — Stone Collection

Create an elegant introduction to the material catalogue.

Display selected stone materials in a premium editorial grid.

Each material card should include:

- Material name.
- Stone category.
- Main photograph or texture.
- Short description.
- Link to its detail page.

Add a clear CTA:

"EXPLORE THE COLLECTION"

## Section 04 — From Quarry to Architecture

Create a visual storytelling sequence showing the transformation of stone.

Four stages:

1. Origin.
2. Extraction.
3. Processing.
4. Architecture.

Use a combination of photography, typography, scroll animations and visual transitions.

Do not claim specific production processes unless confirmed by company information.

## Section 05 — Industrial Excellence

Present the company's industrial capabilities.

Potential content areas:

- Quarries.
- Factories.
- Processing technology.
- Custom manufacturing.
- Quality and precision.
- Industrial capacity.

Use real company information only after checking the official source.

If specific data is not verified, create editable placeholder content clearly marked for validation.

## Section 06 — Selected Projects

Create an editorial project gallery.

Use large photographs, asymmetric layouts and subtle hover interactions.

Each project card should support:

- Project title.
- Country or location, if verified.
- Application.
- Stone material.
- Project image.

Never invent client names, architects, project locations or completed work.

If demonstration content is necessary, label it clearly as conceptual content.

## Section 07 — Innovation & Sustainability

Create a premium section to communicate technological development and environmental initiatives.

Investigate the company's public information about innovation and the Smart Stones project.

Only publish confirmed information.

Do not invent sustainability certifications, environmental savings, production statistics or performance indicators.

## Section 08 — Final CTA

Headline:

"LET'S CREATE SOMETHING THAT LASTS."

Supporting text:

"Discover the possibilities of natural stone with RUIPEDRA."

CTA:

"CONTACT OUR TEAM"

Create a visually memorable transition into the footer.

---

# 6. INTERACTIVE MATERIAL CATALOGUE

Route: /materials

This is a central commercial feature.

Build a premium material discovery interface.

### Catalogue requirements

- Responsive product grid.
- Search field.
- Filter by stone category.
- Filter by colour.
- Filter by finish.
- Filter by application.
- Clear filters action.
- Sort options.
- Product detail links.

Use typed data models.

Suggested material fields:

- id
- slug
- name
- category
- colour
- finish
- applications
- description
- image
- gallery
- technicalData
- featured
- availabilityStatus

Only populate fields with information that has been verified.

Where information is missing, display a neutral "Information available on request" message.

Do not fabricate technical specifications.

### Material detail page

Each material page should include:

- Large visual hero.
- Material name.
- Image gallery.
- Texture close-up.
- Description.
- Available finishes, if confirmed.
- Technical information, if confirmed.
- Suggested applications.
- Related materials.
- Request quotation CTA.

Create a "Save to enquiry" interaction.

For the prototype, store selected materials in client-side state or session state. Do not imply that this is a production account system.

---

# 7. 3D EXPERIENCE

Use Three.js / React Three Fiber selectively.

Create one polished 3D material showcase as a demonstrator.

Possible concept:

A realistic stone block or slab displayed in a minimal dark or neutral environment.

Interactions:

- Rotate using pointer or touch.
- Zoom within reasonable limits.
- Smooth camera movement.
- Lighting that reveals the stone texture.
- Optional material variation controls if suitable textures exist.

The 3D object should feel architectural and premium.

Do not create a heavy 3D experience that slows the website or blocks navigation.

If real material textures are unavailable, create a clearly demonstrative material surface and mark it as a prototype.

Implement a static fallback for mobile devices or browsers where WebGL is unavailable.

Do not require WebGL to access the material catalogue.

---

# 8. GSAP AND MOTION DESIGN

GSAP is a core part of the creative direction.

Use ScrollTrigger for:

- Hero entrance.
- Image reveal.
- Text transitions.
- Horizontal storytelling where appropriate.
- Image parallax.
- Section transitions.
- Material showcase interactions.

Use GSAP quickTo or equivalent efficient interactions for selected button and cursor effects.

Implement:

- Subtle button hover feedback.
- Navigation underline transitions.
- Image zoom on hover.
- Smooth reveal effects.
- Refined page transitions where appropriate.

Motion must communicate quality and precision.

Avoid:

- Constant animation.
- Excessive bouncing.
- Unnecessary cursor replacement.
- Scroll hijacking.
- Long loading sequences.
- Animations that make reading difficult.

Respect prefers-reduced-motion.

Ensure GSAP animations clean up correctly when React components unmount.

---

# 9. NAVIGATION AND UX

Create a premium navigation system.

Desktop:

- Minimal header.
- Logo on the left.
- Main navigation.
- Language selector.
- Contact CTA.

Mobile:

- Elegant menu.
- Large touch targets.
- Simple navigation hierarchy.
- Accessible close control.

Keep the catalogue and contact actions easy to reach.

The visitor must never feel trapped inside an animation.

Create a refined footer containing:

- Company information.
- Navigation.
- Materials.
- Contact details.
- Social links, only if verified.
- Language options.

Do not invent phone numbers, addresses or email addresses.

Use verified public information from the official website or leave clearly marked placeholders.

---

# 10. LANGUAGE STRUCTURE

Prepare the prototype for Portuguese and English.

Portuguese should be the default language.

The language selector must visibly work.

Keep text content in a structured location so that future translations into French and Spanish can be added without rebuilding the pages.

Do not translate product names or technical terminology incorrectly.

---

# 11. VISUAL ASSET MANAGEMENT

Create a clear local asset structure:

public/
  images/
    hero/
    quarries/
    materials/
    architecture/
    production/
    projects/
  videos/
  models/
  textures/

Before using images:

1. Check if actual RUIPEDRA images are available.
2. Prefer company-owned photographs and authorized material.
3. If assets are unavailable, use suitable licensed visual references.
4. Keep a clear distinction between actual company imagery and illustrative imagery.
5. Never imply that stock imagery represents the company's factories, quarries or completed projects.

Create an asset manifest or README explaining which assets need replacement before public launch.

Use optimized formats such as WebP or AVIF where appropriate.

Do not make the site dependent on unstable external image URLs.

---

# 12. CONTACT AND COMMERCIAL CONVERSION

Create a professional quotation enquiry experience.

The prototype form should contain:

- Name.
- Company.
- Email.
- Country.
- Type of enquiry.
- Material of interest.
- Project description.
- Optional quantity or measurements.

Include consent text and validation.

For this prototype, do not pretend that a real enquiry has been sent.

Implement a clearly labelled demo submission state.

Prepare the form architecture for future integration with an API, CRM or email service.

Provide a clear contact route and accessible contact information.

---

# 13. RESPONSIVENESS AND PERFORMANCE

The website must work across:

- Large desktop screens.
- Standard laptops.
- Tablets.
- Mobile phones.

Test the actual layout at different viewport sizes.

Performance requirements:

- Lazy-load non-critical images.
- Use optimized video loading.
- Avoid loading 3D libraries on pages that do not need them.
- Use dynamic imports for heavy components.
- Avoid layout shifts.
- Prevent horizontal overflow.
- Keep animations smooth.
- Provide static fallbacks.
- Optimize fonts.
- Respect reduced-motion settings.

Do not sacrifice usability for visual effects.

---

# 14. SEO AND ACCESSIBILITY

Implement:

- Page-specific metadata.
- Semantic HTML.
- Correct heading hierarchy.
- Descriptive image alt text.
- Keyboard navigation.
- Visible focus states.
- Accessible form labels.
- Sufficient colour contrast.
- Open Graph metadata.
- Sitemap and robots configuration where appropriate.

Prepare the site for future multilingual SEO.

Do not add fabricated testimonials, reviews, certifications or structured business data.

---

# 15. DESIGN QUALITY RULES

The final result must avoid the appearance of an automatically generated template.

Pay attention to:

- Exact spacing.
- Image cropping.
- Typography scale.
- Grid proportions.
- Alignment.
- Section rhythm.
- Responsive composition.
- Navigation details.
- Animation timing.
- Consistency across pages.

Do not use generic gradients as a substitute for art direction.

Do not put every section inside a rounded card.

Do not use excessive icons.

Do not use generic corporate illustrations.

Use visual restraint.

Every section should have a clear reason to exist.

---

# 16. DEVELOPMENT WORKFLOW

Before writing code:

1. Inspect the current workspace.
2. Identify existing files and dependencies.
3. Do not overwrite an existing project without checking.
4. Review the official RUIPEDRA website and public information available.
5. Establish the final route structure.
6. Create the design tokens.
7. Create the initial asset inventory.
8. Present a short implementation plan.

Then develop in stages.

### Stage 1 — Foundation

- Initialize or configure Next.js.
- Configure TypeScript and Tailwind.
- Establish design tokens.
- Create global layout.
- Create navigation and footer.
- Configure fonts.

### Stage 2 — Homepage

- Implement all homepage sections.
- Build the visual hierarchy.
- Add the main GSAP interactions.
- Optimize the hero.

### Stage 3 — Catalogue

- Create typed material data.
- Build filters and search.
- Build material cards.
- Build material detail pages.

### Stage 4 — Immersive features

- Implement the 3D demonstration.
- Add scroll storytelling.
- Add microinteractions.
- Add responsive fallbacks.

### Stage 5 — Remaining pages

- Projects.
- Production.
- Innovation.
- About.
- Contact.

### Stage 6 — Quality assurance

- Run the development server.
- Inspect pages in a browser if browser tooling is available.
- Test mobile and desktop.
- Check all navigation links.
- Check console errors.
- Check TypeScript.
- Check lint.
- Fix layout problems.
- Check animation cleanup.
- Verify fallbacks.

Do not declare the project complete simply because the development server starts.

---

# 17. IMPORTANT CONTENT INTEGRITY RULES

This is a concept prototype, not an authorized company publication.

Never invent:

- Company statistics.
- Revenue.
- Employees.
- Production capacity.
- Certifications.
- Technical properties of stone.
- Project clients.
- International customers.
- Sustainability results.
- Product availability.
- Contact information.

Use official public information where verified.

Mark missing information as:

[REQUIRES COMPANY VALIDATION]

Use demonstration content only when clearly identified as illustrative.

Do not use the name or identity of a real client in fictional projects.

Do not claim that the prototype is connected to the company's internal systems.

---

# 18. FINAL ACCEPTANCE CRITERIA

The prototype is ready for presentation only when:

- The homepage looks like a premium architectural brand.
- The hero creates a strong first impression.
- The design is consistent across all pages.
- The catalogue can be explored and filtered.
- At least one material detail page is complete.
- The 3D demonstration works or has a graceful fallback.
- GSAP animations work without breaking navigation.
- The mobile experience is polished.
- Portuguese and English navigation work.
- The contact form clearly behaves as a prototype.
- There are no fabricated company claims.
- The project builds without TypeScript errors.
- The README explains how to run the project and replace assets.

---

# 19. HOW YOU SHOULD WORK WITH ME

Work as a senior developer, not as an autocomplete tool.

Make technical decisions based on the project's objectives.

If a feature is too expensive or complex for the prototype, propose a lighter alternative that preserves the visual result.

Do not silently remove important requirements.

Do not install unnecessary packages.

Do not create fake backend functionality.

Do not claim that something works without testing it.

After each major stage, report:

1. What was implemented.
2. Which files were created or modified.
3. Which features are functional.
4. What still needs validation.
5. How to test the result.

Start by inspecting the workspace and preparing the architecture. Then implement the foundation and homepage first.

**The ultimate objective: create a visual experience that makes a company with RUIPEDRA's industrial scale look as sophisticated digitally as it is in the real world.**