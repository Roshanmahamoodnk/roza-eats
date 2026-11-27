# Roza Eats: routine coach experience

## Current direction — 27 November 2026

**Your work takes focus. Your food needs a plan.** The user has replaced the daily Kerala-lunch offer with protein-focused meal prep and two weekly deliveries. The current homepage, menu explorer, food log and assessment reflect this. See [current release](MEAL-PREP-RELEASE-2026-11-27.md). Earlier design notes below are historical where they refer to the six-meal studio, daily lunch or scroll-driven motion. Native calm scrolling is intentional.

The delivery weekdays are illustrative, not confirmed. Final recipes, nutrition, allergens, chilling/freezing formats, cold-chain validation, component shelf life, reheating instructions and commercial costing are launch gates. Existing verified-contact, service-area, fee, capacity and launch-date inputs remain outstanding. No booking or health result is implied.

## Positioning

**Your Kerala food. A routine that fits you.**

Roza's useful difference is coordinated support: understand a person's actual day, develop familiar meals with repeatable portions, plan the next lunch, then review what they can keep doing. The offer earns trust through kitchen consistency and qualified support. A calorie number alone is not the product.

The first audience is busy adults in Kozhikode who enjoy local food and want less daily decision-making. Recognize late lunches, tea breaks, meetings, family meals and evening walks. Do not imply a fifty-year operating history or blame Kerala cuisine.

## Visitor journey

| Stage | Visitor thought | Interface and next action |
| --- | --- | --- |
| Recognition | This sounds like my day. | Familiar-food hero and three ordinary-day moments; start with timing, portions or tea-time habits. |
| Measurement | What changes when a portion changes? | A scroll-driven oil/rice/protein story with independent calculations, visible assumptions and an M2 studio handoff. |
| Understanding | What does Roza do? | Understand, plan, schedule, review; explain nutrition, chef and fitness roles as the service model. |
| Appetite | Can I keep food I enjoy? | Six familiar meals, customization, portions and ingredients. |
| Trust | Why should I believe this? | Primary sources, transparent estimates, visible assumptions and prelaunch status. |
| Relevance | Would it fit me? | Eight short assessment steps with why each question matters; no signup before results. |
| Value | I learned something useful. | First habit, preference-based ideas, optional broad maintenance estimate and general activity/rest guidance. |
| Practice | Can I start now? | An optional seven-day habit planner with a chosen meal time, honest check-ins, local save and printable export; no signup or health score. |
| Conversation | Can someone help me? | One contact destination, reviewable message and explicit choice to send. |

## Visual and motion direction

Forest green, warm ivory, lime and small orange accents form a familiar food brand. Oversized English headings and separately tuned Malayalam type give both languages room. The wordmark uses original typography, not an imitation of Zomato or Uber Eats.

Existing Nano Banana food assets stay consistent across stories, cards and the builder. Images are illustrative and do not change with exact gram selections. Captions explain this. Scroll reveals introduce sections; sticky navigation and a mobile CTA keep the next action available. Motion can be paused and operating-system reduced-motion preferences are respected. No autoplay video or simulated clinical outcome is used.

## Evidence and honest persuasion

| Message | Basis and boundary |
| --- | --- |
| Familiar food can belong in a varied pattern | WHO healthy-diet guidance and ICMR–NIN 2024. Portions, quality and the overall pattern matter. |
| Fat is needed; amount and type matter | WHO. Count oil, coconut and other sources rather than calling fat a villain. |
| Protein and strength activity belong together | WHO diet/activity guidance. No promise that a meal builds muscle or all low-carb diets cause weakness. |
| Sustainable plans need ongoing support | NIDDK. DIETFITS found no significant 12-month weight-loss difference between its healthy low-fat/low-carb groups; it was not a Roza or universal keto trial. |
| Activity and sleep matter | WHO adult activity and CDC sleep guidance. Distance is time × pace, never a requirement to burn off biriyani. |
| Body estimates are optional and approximate | Mifflin predicts resting energy; FAO PAL bands are broad population references. Individual targets need appropriate professional review. |

Primary sources and exact limitations are published in `evidence.html`.

## Operational proof before selling the promise

1. **Recipe version control:** assign SKU/formula revisions; record raw/cooked weights, yield, oil/coconut/salt, specifications, allergens and serving tolerance. Tie website estimates to approved formulas.
2. **Structured trials:** compare a small number of oil/portion/process variants using a prespecified trial sheet. Record taste, texture, aroma, appearance, hunger feedback, portion acceptance and delivery-hold quality. Define taste and safety acceptance criteria; a tasting does not establish health outcomes.
3. **Commercial validation:** calculate ingredient, packaging, labor, waste and route costs from quotes and pilot records. Finalize price and capacity before accepting orders.
4. **Qualified review:** publish real staff names, roles and relevant credentials with consent. Define when a nutritionist or clinician reviews needs before recommendations.
5. **Fulfillment proof:** establish food safety, holding temperatures, allergen controls, delivery windows, complaint handling and rescheduling rules; log actual dispatch/arrival times and exceptions.
6. **Progress evidence:** with consent, track adherence, satisfaction, hunger feedback and operational reliability. Clinical measures belong with qualified professionals. Use genuine, consented customer accounts. Reward useful feedback or consistency, never specified weight loss or positive testimonials.

## Pilot and conversion learning

Start with six lunch meals and a defined Kozhikode route. Set real enrollment capacity from kitchen and delivery capability. Publish an early-bird offer only after its benefit, eligibility, dates and terms are approved. No fake scarcity or unverified discount is included now.

After contact activation, track aggregate visits, assessment starts/completions, message opens, enquiries received, qualified conversations, paid trials, repeats and cancellations with a consent-respecting implementation. A message open is not an enquiry or booked callback. No analytics is installed in this version; health/body answers must not go to analytics.

Test one material change at a time, such as “Find my food routine” versus “Plan a better lunch.” Define outcome and observation period first. Review completion/drop-off alongside qualified enquiries, not clicks alone.

## Outstanding inputs

- Verified Roza business WhatsApp or email to activate the single contact flow.
- Prices, confirmed service zones/windows, capacity, terms and support process before orders.
- Approved formulations, product nutrition, ingredient/allergen specifications, real team profiles and consented product/customer photos.
- Native Malayalam editorial review before paid campaigns, especially nuanced nutrition wording.

The current site openly describes prelaunch limits while providing the complete exploration interface.


## Continuation checkpoint · 6 November 2026

The assessment-to-practice journey is implemented in `my-week.html`. It carries only a habit and meal preference into a seven-day plan, offers optional device saving, and never creates a delivery booking, health score or automatic reminder. Existing Nano Banana assets and blank contact configuration are preserved.

Verification: 25 calculation, scheduling, assessment and planner tests; browser checks of handoff, save/reload/removal, check-ins, date-change confirmation/cancel, narrow English/Malayalam layouts and Malayalam TXT download. Print CSS and the native print control are present; generated PDF output remains unverified.

A reproducible planner issue was found during QA: after a date change, the reset-confirmation panel was below the viewport (top about 1,575 px in a 936 px viewport). The update explicitly scrolls the confirmation into view before focusing it; recheck placed the panel within the viewport and cancel preserved existing entries. A one-off browser-control click during assessment scrolling opened the nearby evidence link; the cause was not established. Returning to the result and clicking the same verified planner link succeeded, carrying the correct habit and meal. This is not evidence of a site outage.

Next resumable work: verify the deployment of this commit, then stop if it succeeds and no new defect or instruction exists. Commerce and enquiries continue to wait for the outstanding business inputs above. Do not create extra changes merely for continuity checks.

## App experience upgrade · 6 November 2026

Newly authorized work: make the existing website feel like a polished food app with a human, low-reading journey. Implemented a bolder food-led homepage, short choice-and-response interaction, filtered swipeable meals, a scroll-linked routine story, an always-available five-action dock, and a native help dialog across all pages. The assessment now has contextual acknowledgements and an evolving visual companion; explanations are available on demand. Critical clinical-review information remains visible. No new claims, staff identities, customer stories, prices or contact destinations were invented.

Design references: [Apple motion guidance](https://developer.apple.com/design/human-interface-guidelines/motion), [Apple onboarding guidance](https://developer.apple.com/design/human-interface-guidelines/onboarding), [Google Material](https://m3.material.io/), and [Gary Der's Uber Eats design case study](https://garyder.design/uber-eats). These informed short interactions, helpful feedback and clear next actions, not copied branding or a claim of equivalent conversion performance. Conversion improvement still needs real measurement after launch.

Observed issue and repair: during mobile QA, the root `html` element had the `motion-off` class but computed `scroll-behavior: smooth`. The descendant motion rule did not affect the root. [MDN scroll-behavior](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/scroll-behavior) explains that the root setting controls viewport scrolling, and [scrollIntoView](https://developer.mozilla.org/en-US/docs/Web/API/Element/scrollIntoView) explains that `auto` follows the computed CSS setting. Added an explicit `html.motion-off` override; browser recheck returned `auto`, and the complete professional-review assessment path then succeeded. A failed automated selection during scrolling was observed; the click's precise failure mechanism was not independently established.

Other QA corrections: reduced the Malayalam hero/stamp sizing after an 8 px horizontal overflow; the revised 360 px frame measured equal 345 px content/scroll widths (the remaining 15 px is the desktop browser's frame scrollbar). Corrected the old menu link to the renamed homepage “how” anchor. A help-close attempt found the dialog already hidden after preview updates; current state was inspected and testing continued, with no duplicate submission or production change. This was a local preview/test interruption, not evidence of a public outage.

Validation: 25 existing automated tests pass. Desktop/narrow English/Malayalam checks cover the new navigation, intent handoff, meals, portion/protein controls, ordinary and review-first assessment results, weekly handoff, help state and motion. All nutrition/scheduling calculations and Nano Banana assets remain unchanged. No new analytics or sensitive-data persistence was added.

Next checkpoint: publish this upgrade, wait for its GitHub Pages run, and verify the public experience before any optional follow-up push. Enquiry activation and commerce still depend on the outstanding launch inputs above.

### Publication checkpoint: connection recovered

The first ordinary `git push origin main` returned `fatal: could not read Username for 'https://github.com': No such device or address`. A subsequent API read confirmed remote `main` remained `eedc1e9f2dc0978a80705710426389bf28484a38`; its last Pages run was successful `42255426270`. No new deployment started from that attempt. This was a publishing-authentication blocker, not a site outage or build failure. The reason the earlier connection was unavailable is unknown.

The user then connected GitHub during the same turn. Publication resumed through the connected repository API, preserving the existing tree and using a checked parent/head for a single atomic branch update. [GitHub's authentication guidance](https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/about-authentication-to-github) distinguishes public reads from authenticated access. No credentials were guessed, copied from another account, or exposed.

Next resumable step: inspect the latest branch and this redesign's Pages run, finish any pending deployment, and verify the public homepage/assessment. The final task result records the observed deployment outcome. Do not push optional follow-up documentation while Pages is still running. All outstanding launch inputs remain as listed above.

### Final live hover correction

The first redesign deployment completed successfully (commit `e7eba33a0665de42cd7c19f9ae0468c6ad648fed`, Pages run `42279666345`). The final public browser check then exposed a hero-button hover contrast issue: the inherited generic button hover turned its background dark while the orange button retained dark text. Added an explicit light text colour for that hover state and bumped the shared stylesheet URL. This is a bounded repair after the first deployment finished, not an optional push during an active deployment. Verify the latest Pages run and the public button before closing the task.


## Measured-food motion upgrade · 7 November 2026 (IST)

Authorized scope: make scrolling explain real, measured food choices through motion and numbers. Started from verified remote main `fd9eb2a1e7e036535c536b9603871fb5dd07ea17`; the earlier experience and hover fix were already deployed. This is new requested work, not a continuation of an unresolved Pages failure.

Implemented three independent scenes in `scroll-lab.css`, `scroll-lab.js` and `scroll-lab-model.js`. Desktop pairs flowing explanation with a sticky board; phones pin a shorter board above the current explanation. Oil uses an accurately aligned vessel diagram; rice uses a gram ruler and an explicitly illustrative meal photo; chicken shows both protein and energy increases. Native scrolling, chapter buttons, short bilingual copy and an existing meal-studio CTA keep the story usable. Reduced motion uses final static values and removes image movement/transitions. The existing routine, planner, evidence/privacy safeguards and Nano Banana imagery are preserved.

### Evidence and boundaries

- Oil: hypothetical 10→5 g added coconut oil, 892 kcal/100 g, 44.6 kcal less from this oil alone. Assumes all oil is retained and consumed. Not an actual Roza reformulation or restaurant comparison.
- Rice: M2 cooked brown rice 200→150 g, 123 kcal/100 g, 61.5 kcal difference; chicken, vegetables and curd unchanged. Rice's protein and fibre also decrease.
- Chicken: M2 100→150 g cooked chicken with proportional marinade, approximately +15.67 g protein and +92.25 kcal. Rice remains 150 g, vegetables 120 g, curd 80 g.
- These examples are independent; differences are not added together. No health score, disease/weight-loss forecast, universal protein target or guaranteed customer outcome.
- WHO's current healthy-diet guidance and FAO's food-energy factors were consulted. Exact example calculations use the existing USDA-linked reference model, whose finished-product validation is still outstanding. Detailed formulas and links are published at `evidence.html#measure-story`.

### Observed issue, repair and verification

A narrow-screen chapter jump initially left the requested explanation below the intended reading area. The first jump calculation used the board's current viewport bottom, which changes before the board reaches its sticky position. It now targets the CSS sticky top plus the board's height, providing a stable reading position. The initial observation also involved native smooth-scroll settling, so the precise contribution of browser timing is not established. [MDN documents that bounding rectangles are viewport-relative](https://developer.mozilla.org/en-US/docs/Web/API/Element/getBoundingClientRect) and [scrollTo uses document coordinates](https://developer.mozilla.org/en-US/docs/Web/API/Window/scrollTo). After the repair, a 360 px jump from the top to Rice and Malayalam Protein navigation reached their matching content and active scene. Oil tick marks were aligned to the same fill formula during visual review.

One read-only browser observation returned a transport error (`http/request failed` to the browser service). Retrying that read succeeded without any site change. This is evidence of a transient tool transport failure, not a website outage; no deeper cause was established. Browser-extension metadata errors were separate from the site's scripts.

Verification: 29 automated calculation/scheduling tests passed, including four new independent-example tests. Browser checks covered desktop, 390/360 px phones, English/Malayalam, all scene endpoints, native scroll, chapter buttons, keyboard activation, motion-off values, method disclosure and M2 studio navigation. No changes were made to contacts, prices, delivery capacity or recipe assets.

Next resumable step: publish this single checked tree, finish its Pages run, and confirm the public measurement story. The final task result records the deployed commit/run; do not push optional documentation while deployment is active. Launch still depends on the previously listed business inputs.

## Award-reference design pass · 7 November 2026 (IST)

Started from remote main `5b7248baa18df088c4ef915401e748d423571fe3`; the existing measurement story was published successfully. The requested visual reference board was created and inspected before source edits. It uses attributed CSSDA gallery stills for research only. No reference image, logo, copy or layout is shipped with Roza. Existing Nano Banana 2.1 assets remain unchanged.

### Reference → original Roza decision

| Reference | Studied idea and scope | Roza implementation |
| --- | --- | --- |
| [Hungry Tiger / Artemii Lebedev](https://www.cssdesignawards.com/sites/hungry-tiger/47670/) | Food as the focal object; strong typographic hierarchy and image reveals. Award stills and live product staging were inspected. | An original three-chapter Kerala ingredient story, with familiar components, measured preparation and a finished meal. Each chapter has a direct next action. |
| [Promeat / Chipsa](https://www.cssdesignawards.com/sites/promeat/47856/) | The award description identifies an editorial/WebGL sequence focused on product and craft. | Short preparation notes beside existing Roza photography concepts; native image crossfades instead of a WebGL scene. |
| [Root Food / ET Studio](https://www.cssdesignawards.com/sites/root-food/44099/), [creator interview](https://www.commarts.com/webpicks/root-food) | The creator describes horizontal desktop chapters, vertical mobile storytelling, a recipe-book rhythm and compressed images. | A linear mobile journey with short chapters, plus “Your day / Your plate / Your week” orientation across tools. The first action follows the result immediately; the habit precedes configuration. |
| [More Nutrition / FUTURE THREE](https://www.cssdesignawards.com/sites/more-nutrition/48168/) | Confident product staging and colour in a self-initiated Matcha Latte concept, not a verified production checkout. | Expressive desktop image staging; a simpler mobile composition with manual controls. Motion is optional, without an animation/rendering dependency. The mobile simplification is Roza's design decision, not a claimed observation of that site's complete flow. |

### Complete journey and interaction choices

- Homepage: the former late kitchen panel becomes the ingredient story before `#portions`. Each of the three chapters connects to the assessment, measured example or M2 builder. The working measurement story and original numerical assumptions are unchanged.
- Assessment: non-navigational route context avoids accidentally discarding in-memory answers. Existing practice handoff moves directly after the first habit/energy block, with the same snapshot download handler available alongside it.
- Meal studio: native anchor links jump to the base, protein, sides and summary; target groups can receive keyboard focus. All ingredient choices remain visible. The lunch review links to habit practice, explicitly retaining the lunch bag separately and making no booking claim.
- Weekly practice: only a fresh valid assessment handoff triggers the welcome note; saved plans retain precedence. The current habit is shown before date/time settings. No extra profile fields are copied or stored.
- Accessibility/performance: native scrolling, requestAnimationFrame only when needed, offscreen observer gating, reduced-motion media query plus existing preference control, visible keyboard focus, pressed-state chapter controls, normal document reading without JavaScript, original images with concept captions and reserved image geometry. Mobile chapters are user-selected; desktop chapters follow scroll without announcing every change.

### Observations, repair and verification

Promeat's live site could not render in the cloud browser. Captured console output explicitly reported `THREE.WebGLRenderer: A WebGL context could not be created` with GL vendor/renderer disabled. This is a limitation of that inspection environment, not evidence that the reference is generally down. Its CSSDA imagery and description were used instead; its live motion was not claimed as verified. This reinforced using native DOM/CSS for Roza.

A desktop chapter-button jump was aligned to the fixed stage top during QA so the requested chapter begins beside its photo rather than in the middle of the viewport. Keyboard activation and the active chapter/image were subsequently verified. Two QA tools briefly became unavailable when the execution environment was marked unavailable. Once it was available again, a read-only Git check confirmed all edits were retained; the interrupted browser read was resumed. No external mutation was in flight. The underlying environment interruption cause was not established, and no site outage is inferred.

Verification: all 29 existing calculation, calendar, scheduling and privacy tests passed; changed JavaScript parses and Git whitespace checks pass. Browser QA covers desktop, 360/390 px phone frames, English/Malayalam with no horizontal document overflow, chapter buttons and keyboard activation, motion-off static image changes, the original measurement-story controls, builder ingredient changes and focused summary navigation, the professional-review assessment, earlier snapshot download, fresh weekly handoff, a verified time update, and the separate schedule-review-to-habit link. Source-backed nutrition formulas, launch disclosures and blank contact configuration are unchanged. Malayalam still needs native editorial sign-off before a commercial launch; no conversion uplift is asserted.

Next resumable step: publish this checked tree once, finish its GitHub Pages run, and inspect the public homepage and journey controls. The final task result records the actual commit and deployment outcome. Do not push optional follow-up notes while the deployment runs. Missing business launch inputs remain listed above.


## Whole-journey design system · 7 November 2026 (IST)

The requested cross-product pass builds on `00b2a322d30a5625488bd41ba446f9c5bce8481f`. See [the full audit](DESIGN-AUDIT-2026-11-07.md) for official award criteria and score evidence, the absence of written jury rationales, explicitly labelled design analysis, nine journey steps, implementation decisions, testing and observed browser interruptions. New food-led catalogue staging, readable controls, habit-led results, weekly shortcuts and an evidence reading key share one small visual layer. No recipe/calculation model, clinical/privacy safeguard, contact destination or Nano Banana image was changed. The checked tree should be published as one commit; the task result records the actual Pages outcome. Existing launch inputs above remain outstanding.

## 10 November 2026 — human service direction implemented

Selected direction blend: ordinary-day homepage, conversational assessment, familiar-plate menu. Original fictional character imagery is clearly identified; it is not UGC, staff photography or proof of outcomes. Roza service stages are presented as in development. One week / three months / six months / one year describe opportunities to review habits, never guaranteed clinical changes or purchasable subscription tiers.

The award-informed principles already documented in this repository remain: Hungry Tiger inspired making ingredients understandable; Promeat informed food-led editorial hierarchy; Root Food informed a linear native-scroll mobile journey; More Nutrition informed adapting density to mobile rather than reproducing desktop motion. These are our design interpretations, not jury statements, and no reference branding/assets are used. User feedback against disturbing scroll effects takes precedence: no scroll hijacking, autoplay story, pinned sequence or new parallax is introduced.

Health questions are optional disclosures on `care.html`, outside the assessment funnel. Sources include NIDDK, AAD, NHS, NHLBI, NICE, WHO and ADA. Dark neck patches and tiredness are not diagnostic scores. Muscle activity is not described as pancreas repair. Individual testing, disease treatment and medication decisions belong to treating clinicians. Nutrient targets are not medical prescriptions. Do not enable free consultation booking or claim a professional roster before the team, availability and contact are verified.

First-question reordering does not alter the energy/nutrition/schedule engines. Body/health answers remain ephemeral. New BMI text is shown only when the existing eligible adult energy result is available. There is no new analytics, report upload, health-photo analysis or background transmission. Further clinical/editorial review and Malayalam native-language review remain launch work, alongside final recipe validation and the existing operational inputs.
