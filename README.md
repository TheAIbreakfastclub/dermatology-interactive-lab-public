# Dermatology Interactive Lab

![Dermatology Interactive Lab — From skin biology to clinical evidence](assets/hero.svg)

**Read the evidence. Question the claim.**

[Start LCA practice](https://theaibreakfastclub.github.io/dermatology-interactive-lab-public/)

French guided reading of JADE COMPARE with English source material, PICO, 15 questions and local timed practice. Formative prototype pending medical review. No official grade.

## Free exploration

An experimental English-language learning environment for medical education, linking dermatological mechanisms to the critical appraisal of clinical evidence.

[Open the interactive Skin Atlas](https://theaibreakfastclub.github.io/dermatology-interactive-lab-public/atlas.html)

Explore the skin model, browse 192 OCT sections and search 74 HuBMAP entries. Choose **Guided journey** for nine activities through to trial appraisal. WebGL is optional thanks to a 2D fallback. Export notes before reloading. See **Help and credits** for data sources and licences. This educational prototype is not a clinical tool.

## Previous student course

[Open RC5 Student Edition (supervised pilot candidate)](https://theaibreakfastclub.github.io/dermatology-interactive-lab-public/student-rc5.html)

[Explore Inside the Skin — Cinematic Experience](https://theaibreakfastclub.github.io/dermatology-interactive-lab-public/cinematic.html) · [Source](cinematic.html)

Standalone conceptual introduction to the skin barrier, cellular signalling, gene regulation and clinical evidence. The original guided course is preserved, with student onboarding, optional local saving and a notebook export.

> RC5 supervised student pilot candidate. Instructor approval, scientific/pedagogical review and classroom browser testing remain required before distribution. Not a clinical decision-support, diagnostic or secure examination tool.

## Explore the laboratory

| Learning area | Available in RC4 |
|---|---|
| Skin architecture | Interactive schematic skin layers and barrier model |
| Molecular mechanisms | Controlled animations of JAK–STAT signalling |
| Clinical trial methodology | Study design, PICO, masking and endpoints |
| Biostatistics | Interpretation of trial results, effect sizes and multiplicity |
| Critical appraisal | Formative reasoning, feedback and revision |
| Molecular and genomic research | Experimental viewer for imported coordinates and research data; no validated live prediction API |

### Contextual visual help

| Skin barrier | Cytokine signalling |
|---|---|
| ![Skin barrier visual aid](assets/skin-barrier.png) | ![Signalling visual aid](assets/signalling.png) |

Actual development captures of schematic teaching models, not to scale. The full guided pathway contains 80 formative adaptations, 11 seminar activities, four follow-up blocks and 14 contextual aids.

## Evidence and educational scope

The laboratory is based on critical appraisal of Bieber et al., *Abrocitinib versus Placebo or Dupilumab for Atopic Dermatitis*, NEJM 2021;384:1101–1112. [Article DOI](https://doi.org/10.1056/NEJMoa2019380) · [Trial registration](https://clinicaltrials.gov/study/NCT03720470).

The aim is to distinguish experimental evidence, computational predictions and conceptual simulations. Mechanistic illustrations do not establish clinical superiority or predict individual response.

## Access and privacy

Open the RC5 link above in a modern browser, or download `student-rc5.html` and open it locally. No account, paid API or mandatory generative AI service is required. Do not enter real patient information. Session progress is kept in memory by default. Students may explicitly opt into local storage of anonymous progress and notes, remove the stored copy, or export a local text notebook. No automatic upload. Formative answers are included in browser code; this is not a secure examination platform.

## Instructor checklist before sharing

- Provide the licensed original paper and the existing seminar handout.
- Review question feedback, clinical terminology, limitations and source permissions.
- Verify classroom browsers (mobile and desktop), save/resume, notebook export and reduced motion.
- Confirm formative use only: the source exposes answers; completion is not a grade.
- Instruct learners not to submit or store personal, patient or confidential information.

## Development status

Alongside the new atlas, this repository contains the RC5 static student pilot candidate. The experimental molecular viewer is excluded from the standard interface; its research-preview route is not an access-control boundary. Molecular WebGL, authentic bundled structures, Atlas integration and real RNA-seq prediction are not represented as validated capabilities of this public version. Future student release depends on scientific, pedagogical, rights and technical review.

The private development repository is managed separately. No institutional or trial-author endorsement is implied. Third-party sources retain their respective rights; no project-wide open-source license is granted.
