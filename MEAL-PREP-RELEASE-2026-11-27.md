# Meal-prep release — 27 November 2026

## What changed
The current offer is a proposed protein-focused meal-prep service for busy adults in Kozhikode, with two deliveries a week. The previous Kerala studio is archived without deleting its calculations or Nano Banana imagery. The new homepage uses a 232 kB WebP food concept, labelled AI-generated; it is not an exact serving photograph. Native scrolling, visible content, semantic controls and existing reduced-motion preferences are retained.

The seven-day menu has 21 entries from the supplied V1.5 poster, with breakfast/lunch/dinner inclusion controls and swaps within each meal type. Totals update with selections. An illustrative Monday/Thursday delivery schedule applies a 24-hour IST cutoff and exports a draft, not an order. The assessment asks about reliable refrigeration/freezing and safe reheating, and directs uncertain storage, vegetarian needs and allergy review toward human evaluation. A food log counts only checked default-menu meals and supports optional current-record storage, reset and export. It does not measure intake or diagnose progress.

## Nutrition provenance and corrections
All meal calories and protein are transcribed development estimates, not independently verified product labels. The individual meal rows average 1,680.3 kcal and 174.0 g protein/day. Monday sums to 1,669 kcal, not the poster's 1,709. Tuesday protein sums to 171.4 g, not 169.6. The headline 175 g protein + 190 g carbohydrate + 44 g fat gives 1,856 kcal using 4/4/9, inconsistent with the stated 1,717 kcal. Carbohydrate, fat, fibre and micronutrient numbers are therefore not promoted. There is no validated low-GI, very-low-carb, complete-nutrition or guaranteed satiety claim.

The body-weight illustration is gated to suitable adults doing resistance training and explains that 1.6 g/kg is a research reference for total daily intake, not a universal prescription or extra protein to add. No weight is saved or transmitted. Source: Morton et al., 2018, https://pubmed.ncbi.nlm.nih.gov/28698222/ . The existing assessment safeguards and calculations are preserved.

## Food safety and recipe launch gates
General home guidance is separate from product shelf-life validation. Sources: https://www.foodsafety.gov/food-safety-charts/cold-food-storage-charts and https://www.foodsafety.gov/people-at-risk . Cooked components, raw salads, dairy toppings and hard-boiled eggs are not treated as one freezer-ready box. Cooked sprouts/pulses are proposed instead of raw sprouts; this changes the recipe and requires recalculation. No Roza expiry has been invented.

Before sale, the technical team must version every formula with raw ingredient weights, supplier specifications, cooked yield, serving weight, allergens and nutrient calculations. Chicken/beef variants need separate formulas. Resolve the different Monday/Saturday shawarma protein values. Validate cooling, packing, transit temperature, refrigerator/freezer storage, component shelf life and reheating. Run sensory checks after storage/reheat and cost ingredients, labour, packaging, cold-chain delivery and waste before publishing prices or affordability comparisons. These are open decisions, not completed lab work.

## Verification
- 37 automated checks: the 29 existing calculation, assessment, scheduling and habit tests plus 8 new menu, protein-reference, date, delivery-cutoff and tracker-validation tests.
- Browser checked: desktop homepage and meal explorer; 75 kg eligibility-gated illustration gives 120 g/day; meal swap changes totals; empty meal selection disables export; mobile navigation; English and Malayalam menu at 390/360 px; 390 px document width has no horizontal overflow.
- Food log: checked meal + explicit save survives reload; clear removes saved selection; Malayalam rendering verified. Future check-in rejection and private-field stripping covered by model tests.
- Assessment: storage response required before continuing; review-first path omits personal calorie target; missing safe-storage access produces a review message rather than service suitability approval.
- Found and repaired a header CTA foreground-colour collision and stale status text after language switching. No evidence of a deployment outage at implementation time.
- Existing contact configuration remains blank. No contact requests, orders or payments were submitted. No customer health data used in QA.

## Limits and next resumable work
Nutrition and food safety are development gates, not validated by interface tests. Food-log swaps and home meals are not counted; the UI explains this. No cloud account/history is implemented. Actual weekdays, coverage, prices, launch date, capacity, verified contact and qualified professional availability still need business confirmation. New TXT export uses the existing Blob-download pattern; this release does not claim a verified clinical or commercial outcome.
