# KADER AE 2.14.0 → NOOR STUDIO Feature Comparison

> Independent equivalents only. The proprietary KADER source, JSX, JSON and artwork are not redistributed. Every "equivalent" row is an independently built NOOR preset. Verification is **simulated/static only**; no row is an After Effects execution test.

## Summary

| Metric | KADER AE 2.14.0 | NOOR STUDIO |
|---|---:|---:|
| Components / presets | 303 components | 639 presets |
| Categories / packs | 36 | 135 packs |
| Control instances | 10,633 | 10,566 |
| Unique control ids | 1414 | 59 |

### Component status

- **core-equivalent**: 1
- **curated-equivalent**: 140
- **documented-alternative**: 2
- **equivalent**: 16
- **generated-equivalent**: 143
- **partial**: 1

## Category coverage

| KADER category | Components | Equivalent | Partial | Missing | NOOR parity presets |
|---|---:|---:|---:|---:|---:|
| Text (`text`) | 5 | 5 | 0 | 0 | 5 |
| Animated text (`textfx`) | 31 | 31 | 0 | 0 | 31 |
| Captions (`captions`) | 12 | 12 | 0 | 0 | 9 |
| Pills (`pills`) | 1 | 1 | 0 | 0 | 1 |
| Stacks (`stacks`) | 3 | 3 | 0 | 0 | 3 |
| Cards (`cards`) | 15 | 15 | 0 | 0 | 17 |
| Callouts (`callouts`) | 2 | 2 | 0 | 0 | 2 |
| Glass (`glass`) | 2 | 2 | 0 | 0 | 2 |
| Cursor (`cursor`) | 1 | 1 | 0 | 0 | 1 |
| CTA (`cta`) | 2 | 2 | 0 | 0 | 2 |
| Transitions (`transitions`) | 3 | 3 | 0 | 0 | 3 |
| Camera Motion (`camera`) | 1 | 1 | 0 | 0 | 5 |
| SFX (`sfx`) | 2 | 0 | 0 | 0 | 0 |
| Faceless (`faceless`) | 31 | 31 | 0 | 0 | 21 |
| Neon Talk (`neon`) | 7 | 7 | 0 | 0 | 6 |
| Documentary Red (`docu`) | 5 | 5 | 0 | 0 | 5 |
| Liquid Glass (`liquid`) | 13 | 13 | 0 | 0 | 13 |
| Lines & Corners · Text (`gridtext`) | 3 | 3 | 0 | 0 | 0 |
| Lines & Corners · Images (`gridmedia`) | 3 | 3 | 0 | 0 | 0 |
| Effects (`effects`) | 4 | 4 | 0 | 0 | 0 |
| Frosted Glass (`frost`) | 9 | 9 | 0 | 0 | 9 |
| Glass icons (`glassicons`) | 10 | 10 | 0 | 0 | 10 |
| Motion tools (`tools`) | 14 | 13 | 1 | 0 | 0 |
| Trend Style (`pod`) | 22 | 22 | 0 | 0 | 17 |
| Hooks (`hooks`) | 2 | 2 | 0 | 0 | 2 |
| Faceless 3D (`faceless3d`) | 17 | 17 | 0 | 0 | 21 |
| Fluted Glass (`flute`) | 4 | 4 | 0 | 0 | 6 |
| 3D icons (`icons3d`) | 5 | 5 | 0 | 0 | 10 |
| Text on a Path (`textpath`) | 6 | 6 | 0 | 0 | 12 |
| Purple style (`purple`) | 17 | 17 | 0 | 0 | 23 |
| Explainer Style (`explain`) | 5 | 5 | 0 | 0 | 10 |
| 3D Text (`text3d`) | 7 | 7 | 0 | 0 | 14 |
| Glass 3D Text (`glass3d`) | 7 | 7 | 0 | 0 | 13 |
| Pixel Style (`pixel`) | 10 | 10 | 0 | 0 | 15 |
| Kader Motion (`rawimotion`) | 6 | 6 | 0 | 0 | 6 |
| 3D Carousel (`carousel`) | 16 | 16 | 0 | 0 | 16 |

## Component-by-component

| KADER component | Category | KADER controls | NOOR panel controls | NOOR equivalent | Status | Control note |
|---|---|---:|---:|---|---|---|
| Auto Edit (`auto_edit`) | Captions | 0 | 0 | — | equivalent — Transcript-timing-driven assembly of kept segments. Speech-to-text itself is external. | No panel controls in the reference. |
| Smart Pill (`smart_pill`) | Pills | 55 | 13 | `kd-smart-pill` (graphic) | curated-equivalent | Shared NOOR controls; remaining scene-specific slots are edited on the generated layers. |
| Auto Captions (`auto_captions`) | Captions | 20 | 0 | — | equivalent — Transcript-driven caption builder with style, timing, position, box, stroke and shadow controls. Speech-to-text itself is external. | Shared NOOR controls; remaining scene-specific slots are edited on the generated layers. |
| Smart Stack (`smart_stack`) | Stacks | 75 | 13 | `kd-smart-stack` (graphic) | curated-equivalent | Shared NOOR controls; remaining scene-specific slots are edited on the generated layers. |
| Horizontal Stack (`horizontal_stack`) | Stacks | 0 | 13 | `kd-horizontal-stack` (graphic) | curated-equivalent | All core controls exposed as panel parameters. |
| Two-Column Grid (`two_column_grid`) | Stacks | 0 | 13 | `kd-two-column-grid` (graphic) | curated-equivalent | All core controls exposed as panel parameters. |
| Smart Title (`smart_title`) | Text | 66 | 23 | `kd-ref-smart_title` (text) | generated-equivalent | Shared NOOR controls; remaining scene-specific slots are edited on the generated layers. |
| Hero Text Bar (`hero_text_bar`) | Text | 66 | 23 | `kd-ref-hero_text_bar` (text) | generated-equivalent | Shared NOOR controls; remaining scene-specific slots are edited on the generated layers. |
| Keyword Highlight (`keyword_highlight`) | Text | 66 | 23 | `kd-ref-keyword_highlight` (text) | generated-equivalent | Shared NOOR controls; remaining scene-specific slots are edited on the generated layers. |
| Lower Third (`lower_third`) | Text | 66 | 23 | `kd-ref-lower_third` (text) | generated-equivalent | Shared NOOR controls; remaining scene-specific slots are edited on the generated layers. |
| Info Card (`info_card`) | Cards | 66 | 13 | `kd-info-card` (graphic) | curated-equivalent | Shared NOOR controls; remaining scene-specific slots are edited on the generated layers. |
| Statistics Card (`stats_card`) | Cards | 63 | 13 | `kd-stats-card` (graphic) | curated-equivalent | Shared NOOR controls; remaining scene-specific slots are edited on the generated layers. |
| Big Number (`big_number`) | Text | 63 | 23 | `kd-ref-big_number` (text) | generated-equivalent | Shared NOOR controls; remaining scene-specific slots are edited on the generated layers. |
| CTA Button (`cta_button`) | CTA | 61 | 13 | `kd-cta-button` (graphic) | curated-equivalent | Shared NOOR controls; remaining scene-specific slots are edited on the generated layers. |
| End Card (`end_card`) | CTA | 66 | 13 | `kd-end-card` (graphic) | curated-equivalent | Shared NOOR controls; remaining scene-specific slots are edited on the generated layers. |
| Calendar Widget (`calendar_widget`) | Cards | 46 | 13 | `kd-calendar-widget` (graphic) | curated-equivalent | Shared NOOR controls; remaining scene-specific slots are edited on the generated layers. |
| Feature Callout (`feature_callout`) | Callouts | 63 | 13 | `kd-feature-callout` (graphic) | curated-equivalent | Shared NOOR controls; remaining scene-specific slots are edited on the generated layers. |
| Orbit Callouts (`orbit_callouts`) | Callouts | 86 | 13 | `kd-orbit-callouts` (graphic) | curated-equivalent | Shared NOOR controls; remaining scene-specific slots are edited on the generated layers. |
| Smart Glass (`smart_glass`) | Glass | 59 | 25 | `kd-ref-smart_glass` (glass) | generated-equivalent | Shared NOOR controls; remaining scene-specific slots are edited on the generated layers. |
| Glass Card (`glass_card`) | Glass | 70 | 25 | `kd-ref-glass_card` (glass) | generated-equivalent | Shared NOOR controls; remaining scene-specific slots are edited on the generated layers. |
| Smart Cursor Sequence (`smart_cursor`) | Cursor | 0 | 13 | `kd-smart-cursor` (graphic) | curated-equivalent | All core controls exposed as panel parameters. |
| Social Transitions (`transitions_pack`) | Transitions | 11 | 11 | `kd-ref-transitions_pack` (transition) | generated-equivalent | All core controls exposed as panel parameters. |
| Shape Transitions (`shape_transitions`) | Transitions | 8 | 11 | `kd-ref-shape_transitions` (transition) | generated-equivalent | All core controls exposed as panel parameters. |
| Camera Motion (`camera_motion`) | Camera Motion | 12 | 11 | `kd-ref-camera_motion` (transition) | generated-equivalent | Shared NOOR controls; remaining scene-specific slots are edited on the generated layers. |
| Reels Music (`music_library`) | SFX | 0 | 0 | — | documented-alternative — Original music/SFX assets are proprietary and are not redistributed. Legal free sources are documented and linked in the panel. | No panel controls in the reference. |
| SFX Library (`sfx_library`) | SFX | 0 | 0 | — | documented-alternative — Original music/SFX assets are proprietary and are not redistributed. Legal free sources are documented and linked in the panel. | No panel controls in the reference. |
| Natural (`cap_natural`) | Captions | 0 | 23 | `kd-cap-natural` (text) | curated-equivalent | All core controls exposed as panel parameters. |
| Karaoke (`cap_karaoke`) | Captions | 0 | 23 | `kd-cap-karaoke` (text) | curated-equivalent | All core controls exposed as panel parameters. |
| Pop (`cap_pop`) | Captions | 0 | 23 | `kd-cap-pop` (text) | curated-equivalent | All core controls exposed as panel parameters. |
| Pill (`cap_pill`) | Captions | 0 | 23 | `kd-cap-pill` (text) | curated-equivalent | All core controls exposed as panel parameters. |
| Typewriter (`cap_typewriter`) | Captions | 0 | 23 | `kd-typewriter` (text) | curated-equivalent | All core controls exposed as panel parameters. |
| Dynamic (`cap_dynamic`) | Captions | 0 | 23 | `kd-cap-dynamic` (text) | curated-equivalent | All core controls exposed as panel parameters. |
| Block (`cap_block`) | Captions | 0 | 23 | `kd-cap-block` (text) | curated-equivalent | All core controls exposed as panel parameters. |
| Smooth Rise (`cap_rise`) | Captions | 0 | 23 | `kd-cap-rise` (text) | curated-equivalent | All core controls exposed as panel parameters. |
| Smooth Drop (`cap_fall`) | Captions | 0 | 23 | `kd-cap-fall` (text) | curated-equivalent | All core controls exposed as panel parameters. |
| Neon Modern (`faceless_neon`) | Faceless | 53 | 13 | `kd-faceless-neon` (graphic) | curated-equivalent | Shared NOOR controls; remaining scene-specific slots are edited on the generated layers. |
| Realistic Product (`faceless_product`) | Faceless | 63 | 13 | `kd-faceless-product` (graphic) | curated-equivalent | Shared NOOR controls; remaining scene-specific slots are edited on the generated layers. |
| Hero Object (`faceless_hero`) | Faceless | 43 | 13 | `kd-faceless-hero` (graphic) | curated-equivalent | Shared NOOR controls; remaining scene-specific slots are edited on the generated layers. |
| Paper Collage (`faceless_collage`) | Faceless | 48 | 13 | `kd-faceless-collage` (graphic) | curated-equivalent | Shared NOOR controls; remaining scene-specific slots are edited on the generated layers. |
| Pinned Note (`faceless_note`) | Faceless | 48 | 13 | `kd-faceless-note` (graphic) | curated-equivalent | Shared NOOR controls; remaining scene-specific slots are edited on the generated layers. |
| Kinetic Words (`faceless_kinetic`) | Faceless | 43 | 13 | `kd-faceless-kinetic` (graphic) | curated-equivalent | Shared NOOR controls; remaining scene-specific slots are edited on the generated layers. |
| Red circle wipe (`wipe_circle_red`) | Faceless | 0 | 13 | `kd-ref-wipe_circle_red` (graphic) | generated-equivalent | All core controls exposed as panel parameters. |
| Dark circle wipe (`wipe_circle_dark`) | Faceless | 0 | 13 | `kd-ref-wipe_circle_dark` (graphic) | generated-equivalent | All core controls exposed as panel parameters. |
| Paper circle wipe (`wipe_circle_paper`) | Faceless | 0 | 13 | `kd-ref-wipe_circle_paper` (graphic) | generated-equivalent | All core controls exposed as panel parameters. |
| Neon Word (`neon_word`) | Neon Talk | 28 | 23 | `kd-neon-word` (text) | curated-equivalent | Shared NOOR controls; remaining scene-specific slots are edited on the generated layers. |
| Neon Pill (`neon_pill`) | Neon Talk | 28 | 23 | `kd-neon-pill` (text) | curated-equivalent | Shared NOOR controls; remaining scene-specific slots are edited on the generated layers. |
| Photo Banner (`neon_banner`) | Neon Talk | 47 | 23 | `kd-neon-banner` (text) | curated-equivalent | Shared NOOR controls; remaining scene-specific slots are edited on the generated layers. |
| Giant Numeral (`neon_number`) | Neon Talk | 45 | 23 | `kd-neon-number` (text) | curated-equivalent | Shared NOOR controls; remaining scene-specific slots are edited on the generated layers. |
| Side Circle (`neon_side`) | Neon Talk | 29 | 23 | `kd-neon-side` (text) | curated-equivalent | Shared NOOR controls; remaining scene-specific slots are edited on the generated layers. |
| Green Flash (`neon_flash`) | Neon Talk | 0 | 23 | `kd-ref-neon_flash` (text) | generated-equivalent | All core controls exposed as panel parameters. |
| Punch Zoom (`neon_punch`) | Neon Talk | 0 | 11 | `tr-zoom-punch` (transition) | core-equivalent | All core controls exposed as panel parameters. |
| Circle Counter (`docu_count`) | Documentary Red | 36 | 23 | `kd-docu-count` (text) | curated-equivalent | Shared NOOR controls; remaining scene-specific slots are edited on the generated layers. |
| Circle Words (`docu_circle`) | Documentary Red | 33 | 23 | `kd-docu-circle` (text) | curated-equivalent | Shared NOOR controls; remaining scene-specific slots are edited on the generated layers. |
| Glow Text Box (`docu_box`) | Documentary Red | 29 | 23 | `kd-docu-box` (text) | curated-equivalent | Shared NOOR controls; remaining scene-specific slots are edited on the generated layers. |
| Light Title (`docu_title`) | Documentary Red | 30 | 23 | `kd-docu-title` (text) | curated-equivalent | Shared NOOR controls; remaining scene-specific slots are edited on the generated layers. |
| Light Sweep (`docu_sweep`) | Documentary Red | 22 | 23 | `kd-docu-sweep` (text) | curated-equivalent | All core controls exposed as panel parameters. |
| Title & Archive Photo (`heritage_title`) | Faceless | 53 | 13 | `kd-heritage-title` (graphic) | curated-equivalent | Shared NOOR controls; remaining scene-specific slots are edited on the generated layers. |
| Paragraph & Cut-out (`heritage_cutout`) | Faceless | 38 | 13 | `kd-ref-heritage_cutout` (graphic) | generated-equivalent | Shared NOOR controls; remaining scene-specific slots are edited on the generated layers. |
| Portrait & Text Bars (`heritage_portrait`) | Faceless | 44 | 13 | `kd-ref-heritage_portrait` (graphic) | generated-equivalent | Shared NOOR controls; remaining scene-specific slots are edited on the generated layers. |
| Question & CTA (`heritage_cta`) | Faceless | 44 | 13 | `kd-ref-heritage_cta` (graphic) | generated-equivalent | Shared NOOR controls; remaining scene-specific slots are edited on the generated layers. |
| Text Select (`tx_select`) | Animated text | 18 | 23 | `kd-text-select` (text) | curated-equivalent | All core controls exposed as panel parameters. |
| Typewriter (`tx_type`) | Animated text | 16 | 23 | `kd-typewriter` (text) | curated-equivalent | All core controls exposed as panel parameters. |
| Neon Flicker (`tx_neon`) | Animated text | 16 | 23 | `kd-neon-flicker` (text) | curated-equivalent | All core controls exposed as panel parameters. |
| Shine (`tx_shine`) | Animated text | 16 | 23 | `kd-shine` (text) | curated-equivalent | All core controls exposed as panel parameters. |
| Word Pop (`tx_pop`) | Animated text | 17 | 23 | `kd-word-pop` (text) | curated-equivalent | All core controls exposed as panel parameters. |
| Soft Rise (`tx_rise`) | Animated text | 16 | 23 | `kd-soft-rise` (text) | curated-equivalent | All core controls exposed as panel parameters. |
| Kashida (`tx_kashida`) | Animated text | 16 | 23 | `kd-kashida` (text) | curated-equivalent | All core controls exposed as panel parameters. |
| Underline (`tx_underline`) | Animated text | 16 | 23 | `kd-underline` (text) | curated-equivalent | All core controls exposed as panel parameters. |
| Box Reveal (`tx_box`) | Animated text | 16 | 23 | `kd-box-reveal` (text) | curated-equivalent | All core controls exposed as panel parameters. |
| Glow Pill (`tx_pill`) | Animated text | 19 | 23 | `kd-glow-pill` (text) | curated-equivalent | All core controls exposed as panel parameters. |
| Cinematic (`tx_cine`) | Animated text | 17 | 23 | `kd-cinematic` (text) | curated-equivalent | All core controls exposed as panel parameters. |
| Slices (`tx_slice`) | Animated text | 16 | 23 | `kd-slices` (text) | curated-equivalent | All core controls exposed as panel parameters. |
| Focus Brackets (`tx_brackets`) | Animated text | 16 | 23 | `kd-focus-brackets` (text) | curated-equivalent | All core controls exposed as panel parameters. |
| Wave (`tx_wave`) | Animated text | 16 | 23 | `kd-wave` (text) | curated-equivalent | All core controls exposed as panel parameters. |
| Glitch (`tx_glitch`) | Animated text | 16 | 23 | `kd-glitch` (text) | curated-equivalent | All core controls exposed as panel parameters. |
| Marker (`tx_marker`) | Animated text | 17 | 23 | `kd-marker` (text) | curated-equivalent | All core controls exposed as panel parameters. |
| Hand Circle (`tx_circle`) | Animated text | 17 | 23 | `kd-hand-circle` (text) | curated-equivalent | All core controls exposed as panel parameters. |
| Echo Trail (`tx_echo`) | Animated text | 16 | 23 | `kd-echo-trail` (text) | curated-equivalent | All core controls exposed as panel parameters. |
| News Bar (`tx_news`) | Animated text | 23 | 23 | `kd-news-bar` (text) | curated-equivalent | All core controls exposed as panel parameters. |
| Speech Bubble (`tx_bubble`) | Animated text | 18 | 23 | `kd-speech-bubble` (text) | curated-equivalent | All core controls exposed as panel parameters. |
| Flow Gradient (`tx_gradient`) | Animated text | 17 | 23 | `kd-flow-gradient` (text) | curated-equivalent | All core controls exposed as panel parameters. |
| Word Drop (`tx_drop`) | Animated text | 17 | 23 | `kd-word-drop` (text) | curated-equivalent | All core controls exposed as panel parameters. |
| Letter Glow (`tx_glowchar`) | Animated text | 16 | 23 | `kd-letter-glow` (text) | curated-equivalent | All core controls exposed as panel parameters. |
| Swipe (`tx_swipe`) | Animated text | 17 | 23 | `kd-swipe` (text) | curated-equivalent | All core controls exposed as panel parameters. |
| Lines & Corners Phrases (`grid_phrases`) | Lines & Corners · Text | 42 | 23 | `kd-grid-phrases` (text) | curated-equivalent | Shared NOOR controls; remaining scene-specific slots are edited on the generated layers. |
| Lines & Corners Title (`grid_title`) | Lines & Corners · Text | 42 | 23 | `kd-grid-title` (text) | curated-equivalent | Shared NOOR controls; remaining scene-specific slots are edited on the generated layers. |
| Short-lines Note (`grid_note`) | Lines & Corners · Text | 42 | 23 | `kd-grid-note` (text) | curated-equivalent | Shared NOOR controls; remaining scene-specific slots are edited on the generated layers. |
| Lines & Corners Gallery (`grid_gallery`) | Lines & Corners · Images | 48 | 13 | `kd-grid-gallery` (graphic) | curated-equivalent | Shared NOOR controls; remaining scene-specific slots are edited on the generated layers. |
| Lines & Corners Photo (`grid_photo`) | Lines & Corners · Images | 48 | 13 | `kd-grid-photo` (graphic) | curated-equivalent | Shared NOOR controls; remaining scene-specific slots are edited on the generated layers. |
| Glowing Image Card (`grid_card`) | Lines & Corners · Images | 48 | 13 | `kd-grid-card` (graphic) | curated-equivalent | Shared NOOR controls; remaining scene-specific slots are edited on the generated layers. |
| Liquid Pill (`liquid_pill`) | Liquid Glass | 69 | 25 | `kd-liquid-pill` (glass) | curated-equivalent | Shared NOOR controls; remaining scene-specific slots are edited on the generated layers. |
| Frosted Liquid (`liquid_frost`) | Liquid Glass | 69 | 25 | `kd-liquid-frost` (glass) | curated-equivalent | Shared NOOR controls; remaining scene-specific slots are edited on the generated layers. |
| Dark Liquid (`liquid_dark`) | Liquid Glass | 69 | 25 | `kd-liquid-dark` (glass) | curated-equivalent | Shared NOOR controls; remaining scene-specific slots are edited on the generated layers. |
| Liquid Title (`liquid_title`) | Liquid Glass | 69 | 25 | `kd-liquid-title` (glass) | curated-equivalent | Shared NOOR controls; remaining scene-specific slots are edited on the generated layers. |
| Liquid Arch (`liquid_arch`) | Liquid Glass | 100 | 25 | `kd-liquid-arch` (glass) | curated-equivalent | Shared NOOR controls; remaining scene-specific slots are edited on the generated layers. |
| Liquid Lens (`liquid_lens`) | Liquid Glass | 69 | 25 | `kd-liquid-lens` (glass) | curated-equivalent | Shared NOOR controls; remaining scene-specific slots are edited on the generated layers. |
| Glass Orbit Steps (`orbit_glass`) | Liquid Glass | 110 | 25 | `kd-liquid-orbit` (glass) | curated-equivalent | Shared NOOR controls; remaining scene-specific slots are edited on the generated layers. |
| Liquid Pill + Picture (`liquid_img_pill`) | Liquid Glass | 79 | 25 | `kd-liquid-img-pill` (glass) | curated-equivalent | Shared NOOR controls; remaining scene-specific slots are edited on the generated layers. |
| Liquid Panel + Side Picture (`liquid_img_side`) | Liquid Glass | 79 | 25 | `kd-liquid-img-side` (glass) | curated-equivalent | Shared NOOR controls; remaining scene-specific slots are edited on the generated layers. |
| Liquid Card + Picture (`liquid_img_card`) | Liquid Glass | 79 | 25 | `kd-liquid-img-card` (glass) | curated-equivalent | Shared NOOR controls; remaining scene-specific slots are edited on the generated layers. |
| Liquid Card + Picture Below (`liquid_img_bottom`) | Liquid Glass | 79 | 25 | `kd-liquid-img-bottom` (glass) | curated-equivalent | Shared NOOR controls; remaining scene-specific slots are edited on the generated layers. |
| Liquid Arch + Picture (`liquid_img_arch`) | Liquid Glass | 110 | 25 | `kd-liquid-img-arch` (glass) | curated-equivalent | Shared NOOR controls; remaining scene-specific slots are edited on the generated layers. |
| Liquid Picture Bubble (`liquid_img_bubble`) | Liquid Glass | 79 | 25 | `kd-liquid-img-bubble` (glass) | curated-equivalent | Shared NOOR controls; remaining scene-specific slots are edited on the generated layers. |
| Frosted Panel (`frost_panel`) | Frosted Glass | 71 | 25 | `kd-frost-panel` (glass) | curated-equivalent | Shared NOOR controls; remaining scene-specific slots are edited on the generated layers. |
| Frosted Pill (`frost_pill`) | Frosted Glass | 71 | 25 | `kd-frost-pill` (glass) | curated-equivalent | Shared NOOR controls; remaining scene-specific slots are edited on the generated layers. |
| Frosted Title (`frost_title`) | Frosted Glass | 71 | 25 | `kd-frost-title` (glass) | curated-equivalent | Shared NOOR controls; remaining scene-specific slots are edited on the generated layers. |
| Frosted Arch (`frost_arch`) | Frosted Glass | 102 | 25 | `kd-frost-arch` (glass) | curated-equivalent | Shared NOOR controls; remaining scene-specific slots are edited on the generated layers. |
| Frosted Pill + Picture (`frost_img_pill`) | Frosted Glass | 81 | 25 | `kd-frost-img-pill` (glass) | curated-equivalent | Shared NOOR controls; remaining scene-specific slots are edited on the generated layers. |
| Frosted Panel + Side Picture (`frost_img_side`) | Frosted Glass | 81 | 25 | `kd-frost-img-side` (glass) | curated-equivalent | Shared NOOR controls; remaining scene-specific slots are edited on the generated layers. |
| Frosted Card + Picture (`frost_img_card`) | Frosted Glass | 81 | 25 | `kd-frost-img-card` (glass) | curated-equivalent | Shared NOOR controls; remaining scene-specific slots are edited on the generated layers. |
| Frosted Arch + Picture (`frost_img_arch`) | Frosted Glass | 112 | 25 | `kd-frost-img-arch` (glass) | curated-equivalent | Shared NOOR controls; remaining scene-specific slots are edited on the generated layers. |
| Frosted Picture Bubble (`frost_img_bubble`) | Frosted Glass | 81 | 25 | `kd-frost-img-bubble` (glass) | curated-equivalent | Shared NOOR controls; remaining scene-specific slots are edited on the generated layers. |
| Idea icon (`gicon_idea`) | Glass icons | 71 | 25 | `kd-gicon-idea` (glass) | curated-equivalent | Shared NOOR controls; remaining scene-specific slots are edited on the generated layers. |
| Book icon (`gicon_book`) | Glass icons | 71 | 25 | `kd-gicon-book` (glass) | curated-equivalent | Shared NOOR controls; remaining scene-specific slots are edited on the generated layers. |
| Clock icon (`gicon_clock`) | Glass icons | 71 | 25 | `kd-gicon-clock` (glass) | curated-equivalent | Shared NOOR controls; remaining scene-specific slots are edited on the generated layers. |
| Target icon (`gicon_target`) | Glass icons | 71 | 25 | `kd-gicon-target` (glass) | curated-equivalent | Shared NOOR controls; remaining scene-specific slots are edited on the generated layers. |
| Warning icon (`gicon_warning`) | Glass icons | 71 | 25 | `kd-gicon-warning` (glass) | curated-equivalent | Shared NOOR controls; remaining scene-specific slots are edited on the generated layers. |
| Correct icon (`gicon_check`) | Glass icons | 71 | 25 | `kd-gicon-check` (glass) | curated-equivalent | Shared NOOR controls; remaining scene-specific slots are edited on the generated layers. |
| Wrong icon (`gicon_wrong`) | Glass icons | 71 | 25 | `kd-gicon-wrong` (glass) | curated-equivalent | Shared NOOR controls; remaining scene-specific slots are edited on the generated layers. |
| Question icon (`gicon_question`) | Glass icons | 71 | 25 | `kd-gicon-question` (glass) | curated-equivalent | Shared NOOR controls; remaining scene-specific slots are edited on the generated layers. |
| Chart icon (`gicon_chart`) | Glass icons | 71 | 25 | `kd-gicon-chart` (glass) | curated-equivalent | Shared NOOR controls; remaining scene-specific slots are edited on the generated layers. |
| Lock icon (`gicon_lock`) | Glass icons | 71 | 25 | `kd-gicon-lock` (glass) | curated-equivalent | Shared NOOR controls; remaining scene-specific slots are edited on the generated layers. |
| Kader Glow (`rawi_glow`) | Effects | 19 | 1 | `kd-glow` (effect) | curated-equivalent | Shared NOOR controls; remaining scene-specific slots are edited on the generated layers. |
| Motion Curves (`rawi_ease`) | Motion tools | 0 | 0 | — | equivalent — Custom influence curve editor applies native temporal ease to every selected keyframe. After Effects exposes speed/influence, not arbitrary Bezier handles. | No panel controls in the reference. |
| Colour Grading (`kader_color`) | Motion tools | 0 | 0 | — | equivalent — Independent log profiles (S-Log3, V-Log, C-Log3, LogC, D-Log), grading trims and optional .cube LUT. | No panel controls in the reference. |
| Glow Reveal (`pod_reveal`) | Trend Style | 23 | 23 | `kd-pod-glow` (text) | curated-equivalent | All core controls exposed as panel parameters. |
| Outline + Kashida Word (`pod_split`) | Trend Style | 23 | 23 | `kd-pod-split` (text) | curated-equivalent | All core controls exposed as panel parameters. |
| Two-tone Lines (`pod_twotone`) | Trend Style | 32 | 23 | `kd-pod-twotone` (text) | curated-equivalent | Shared NOOR controls; remaining scene-specific slots are edited on the generated layers. |
| Kashida-justified Stack (`pod_stack`) | Trend Style | 22 | 23 | `kd-pod-stack` (text) | curated-equivalent | All core controls exposed as panel parameters. |
| Glowing Kashida Trail (`pod_trail`) | Trend Style | 19 | 23 | `kd-pod-trail` (text) | curated-equivalent | All core controls exposed as panel parameters. |
| Glowing Name (`pod_name`) | Trend Style | 23 | 23 | `kd-pod-name` (text) | curated-equivalent | All core controls exposed as panel parameters. |
| Glass Number or Words (`pod_number`) | Trend Style | 30 | 23 | `kd-ref-pod_number` (text) | generated-equivalent | Shared NOOR controls; remaining scene-specific slots are edited on the generated layers. |
| Spotlight Stat (`pod_spot`) | Trend Style | 18 | 23 | `kd-pod-spotlight` (text) | curated-equivalent | All core controls exposed as panel parameters. |
| Speaker Card + Glass Background (`pod_frame`) | Trend Style | 19 | 23 | `kd-ref-pod_frame` (text) | generated-equivalent | All core controls exposed as panel parameters. |
| Negative + X-ray (`pod_xray`) | Trend Style | 10 | 23 | `kd-ref-pod_xray` (text) | generated-equivalent | All core controls exposed as panel parameters. |
| LED Pixel Block (`pod_pixel`) | Trend Style | 13 | 23 | `kd-ref-pod_pixel` (text) | generated-equivalent | All core controls exposed as panel parameters. |
| Grid Mask (`pod_gridmask`) | Trend Style | 10 | 11 | `kd-pod-grid` (transition) | curated-equivalent | All core controls exposed as panel parameters. |
| Fire Ring Lens (`pod_iris`) | Trend Style | 11 | 11 | `kd-pod-iris` (transition) | curated-equivalent | All core controls exposed as panel parameters. |
| Glass Slab Pass (`pod_glass`) | Trend Style | 11 | 11 | `kd-pod-glass` (transition) | curated-equivalent | All core controls exposed as panel parameters. |
| Punch Zoom + Light Streak (`pod_streak`) | Trend Style | 10 | 23 | `kd-ref-pod_streak` (text) | generated-equivalent | All core controls exposed as panel parameters. |
| Lens Defocus (`pod_defocus`) | Trend Style | 8 | 11 | `kd-pod-defocus` (transition) | curated-equivalent | All core controls exposed as panel parameters. |
| Evidence Board (`collage_board`) | Faceless | 45 | 13 | `kd-evidence-board` (graphic) | curated-equivalent | Shared NOOR controls; remaining scene-specific slots are edited on the generated layers. |
| Scrapbook (`collage_scrap`) | Faceless | 42 | 13 | `kd-scrapbook` (graphic) | curated-equivalent | Shared NOOR controls; remaining scene-specific slots are edited on the generated layers. |
| Paper Tear Reveal (`collage_tear`) | Faceless | 32 | 13 | `kd-ref-collage_tear` (graphic) | generated-equivalent | Shared NOOR controls; remaining scene-specific slots are edited on the generated layers. |
| Notebook Page (`collage_notebook`) | Faceless | 39 | 13 | `kd-notebook-page` (graphic) | curated-equivalent | Shared NOOR controls; remaining scene-specific slots are edited on the generated layers. |
| Cursor Select (`capsule_select`) | Faceless | 23 | 13 | `kd-ref-capsule_select` (graphic) | generated-equivalent | Shared NOOR controls; remaining scene-specific slots are edited on the generated layers. |
| Capsule on a Grid (`capsule_grid`) | Faceless | 37 | 13 | `kd-ref-capsule_grid` (graphic) | generated-equivalent | Shared NOOR controls; remaining scene-specific slots are edited on the generated layers. |
| Frame & Title (`capsule_frame`) | Faceless | 39 | 13 | `kd-ref-capsule_frame` (graphic) | generated-equivalent | Shared NOOR controls; remaining scene-specific slots are edited on the generated layers. |
| Tablet Flip (`capsule_flip`) | Faceless | 38 | 13 | `kd-ref-capsule_flip` (graphic) | generated-equivalent | Shared NOOR controls; remaining scene-specific slots are edited on the generated layers. |
| Capsule Pass & Word Swap (`capsule_swap`) | Faceless | 38 | 13 | `kd-ref-capsule_swap` (graphic) | generated-equivalent | Shared NOOR controls; remaining scene-specific slots are edited on the generated layers. |
| Crown & Boxed Word (`ret_crown`) | Faceless | 35 | 13 | `kd-ref-ret_crown` (graphic) | generated-equivalent | Shared NOOR controls; remaining scene-specific slots are edited on the generated layers. |
| Coloured Page & Character (`ret_mood`) | Faceless | 30 | 13 | `kd-ref-ret_mood` (graphic) | generated-equivalent | Shared NOOR controls; remaining scene-specific slots are edited on the generated layers. |
| Hanging Cards (`ret_cards`) | Faceless | 46 | 13 | `kd-ref-ret_cards` (graphic) | generated-equivalent | Shared NOOR controls; remaining scene-specific slots are edited on the generated layers. |
| Hourglass & Word (`ret_hourglass`) | Faceless | 32 | 13 | `kd-ref-ret_hourglass` (graphic) | generated-equivalent | Shared NOOR controls; remaining scene-specific slots are edited on the generated layers. |
| Flash Words (`ret_words`) | Faceless | 37 | 13 | `kd-ref-ret_words` (graphic) | generated-equivalent | Shared NOOR controls; remaining scene-specific slots are edited on the generated layers. |
| Thorns & Red Word (`ret_thorns`) | Faceless | 27 | 13 | `kd-ref-ret_thorns` (graphic) | generated-equivalent | Shared NOOR controls; remaining scene-specific slots are edited on the generated layers. |
| Rising Character (`ret_rise`) | Faceless | 31 | 13 | `kd-ref-ret_rise` (graphic) | generated-equivalent | Shared NOOR controls; remaining scene-specific slots are edited on the generated layers. |
| Post with Picture (`soc_post`) | Cards | 43 | 13 | `kd-soc-post` (graphic) | curated-equivalent | Shared NOOR controls; remaining scene-specific slots are edited on the generated layers. |
| Post with Tall Picture (`soc_tall`) | Cards | 43 | 13 | `kd-soc-tall` (graphic) | curated-equivalent | Shared NOOR controls; remaining scene-specific slots are edited on the generated layers. |
| Text Post (`soc_text`) | Cards | 41 | 13 | `kd-soc-text` (graphic) | curated-equivalent | Shared NOOR controls; remaining scene-specific slots are edited on the generated layers. |
| Post & Reply (`soc_reply`) | Cards | 47 | 13 | `kd-soc-reply` (graphic) | curated-equivalent | Shared NOOR controls; remaining scene-specific slots are edited on the generated layers. |
| Quote Post (`soc_quote`) | Cards | 45 | 13 | `kd-soc-quote` (graphic) | curated-equivalent | Shared NOOR controls; remaining scene-specific slots are edited on the generated layers. |
| Quote Text Post (`soc_quote_text`) | Cards | 44 | 13 | `kd-ref-soc_quote_text` (graphic) | generated-equivalent | Shared NOOR controls; remaining scene-specific slots are edited on the generated layers. |
| Profile Card (`soc_profile`) | Cards | 36 | 13 | `kd-soc-profile` (graphic) | curated-equivalent | Shared NOOR controls; remaining scene-specific slots are edited on the generated layers. |
| Follow Pill (`soc_follow`) | Cards | 34 | 13 | `kd-soc-follow` (graphic) | curated-equivalent | Shared NOOR controls; remaining scene-specific slots are edited on the generated layers. |
| Notification Icon (`soc_notify`) | Cards | 23 | 13 | `kd-soc-notify` (graphic) | curated-equivalent | Shared NOOR controls; remaining scene-specific slots are edited on the generated layers. |
| Media Card (`soc_media`) | Cards | 33 | 13 | `kd-soc-media` (graphic) | curated-equivalent | Shared NOOR controls; remaining scene-specific slots are edited on the generated layers. |
| Full Story (7 shots) (`ret_story`) | Faceless | 123 | 13 | `kd-ref-ret_story` (graphic) | generated-equivalent | Shared NOOR controls; remaining scene-specific slots are edited on the generated layers. |
| Full Story (5 shots) (`capsule_story`) | Faceless | 105 | 13 | `kd-ref-capsule_story` (graphic) | generated-equivalent | Shared NOOR controls; remaining scene-specific slots are edited on the generated layers. |
| Time · Hourglass · Light sky (`f3d_time_sky`) | Faceless 3D | 48 | 13 | `kd-ref-f3d_time_sky` (graphic) | generated-equivalent | Shared NOOR controls; remaining scene-specific slots are edited on the generated layers. |
| Time · Hourglass · Kader dark (`f3d_time_dark`) | Faceless 3D | 48 | 13 | `kd-ref-f3d_time_dark` (graphic) | generated-equivalent | Shared NOOR controls; remaining scene-specific slots are edited on the generated layers. |
| Time · Hourglass · Bold mint (`f3d_time_mint`) | Faceless 3D | 48 | 13 | `kd-ref-f3d_time_mint` (graphic) | generated-equivalent | Shared NOOR controls; remaining scene-specific slots are edited on the generated layers. |
| Time · Hourglass · Luxury gold (`f3d_time_gold`) | Faceless 3D | 48 | 13 | `kd-ref-f3d_time_gold` (graphic) | generated-equivalent | Shared NOOR controls; remaining scene-specific slots are edited on the generated layers. |
| Money · Dollar on a hook · Light sky (`f3d_money_sky`) | Faceless 3D | 67 | 13 | `kd-ref-f3d_money_sky` (graphic) | generated-equivalent | Shared NOOR controls; remaining scene-specific slots are edited on the generated layers. |
| Money · Dollar on a hook · Kader dark (`f3d_money_dark`) | Faceless 3D | 67 | 13 | `kd-ref-f3d_money_dark` (graphic) | generated-equivalent | Shared NOOR controls; remaining scene-specific slots are edited on the generated layers. |
| Money · Dollar on a hook · Bold mint (`f3d_money_mint`) | Faceless 3D | 67 | 13 | `kd-ref-f3d_money_mint` (graphic) | generated-equivalent | Shared NOOR controls; remaining scene-specific slots are edited on the generated layers. |
| Money · Dollar on a hook · Luxury gold (`f3d_money_gold`) | Faceless 3D | 67 | 13 | `kd-ref-f3d_money_gold` (graphic) | generated-equivalent | Shared NOOR controls; remaining scene-specific slots are edited on the generated layers. |
| Money rain · Light sky (`f3d_rain_sky`) | Faceless 3D | 62 | 13 | `kd-ref-f3d_rain_sky` (graphic) | generated-equivalent | Shared NOOR controls; remaining scene-specific slots are edited on the generated layers. |
| Money rain · Kader dark (`f3d_rain_dark`) | Faceless 3D | 62 | 13 | `kd-ref-f3d_rain_dark` (graphic) | generated-equivalent | Shared NOOR controls; remaining scene-specific slots are edited on the generated layers. |
| Money rain · Bold mint (`f3d_rain_mint`) | Faceless 3D | 62 | 13 | `kd-ref-f3d_rain_mint` (graphic) | generated-equivalent | Shared NOOR controls; remaining scene-specific slots are edited on the generated layers. |
| Money rain · Luxury gold (`f3d_rain_gold`) | Faceless 3D | 62 | 13 | `kd-ref-f3d_rain_gold` (graphic) | generated-equivalent | Shared NOOR controls; remaining scene-specific slots are edited on the generated layers. |
| 3D icon tiles · Light sky (`f3d_tiles_sky`) | Faceless 3D | 66 | 13 | `kd-ref-f3d_tiles_sky` (graphic) | generated-equivalent | Shared NOOR controls; remaining scene-specific slots are edited on the generated layers. |
| 3D icon tiles · Kader dark (`f3d_tiles_dark`) | Faceless 3D | 66 | 13 | `kd-ref-f3d_tiles_dark` (graphic) | generated-equivalent | Shared NOOR controls; remaining scene-specific slots are edited on the generated layers. |
| 3D icon tiles · Bold mint (`f3d_tiles_mint`) | Faceless 3D | 66 | 13 | `kd-ref-f3d_tiles_mint` (graphic) | generated-equivalent | Shared NOOR controls; remaining scene-specific slots are edited on the generated layers. |
| 3D icon tiles · Luxury gold (`f3d_tiles_gold`) | Faceless 3D | 66 | 13 | `kd-ref-f3d_tiles_gold` (graphic) | generated-equivalent | Shared NOOR controls; remaining scene-specific slots are edited on the generated layers. |
| Trips folder → map (`faceless_trips`) | Faceless 3D | 34 | 13 | `kd-ref-faceless_trips` (graphic) | generated-equivalent | Shared NOOR controls; remaining scene-specific slots are edited on the generated layers. |
| Long Kashida (`tx_kashline`) | Animated text | 17 | 23 | `kd-long-kashida` (text) | curated-equivalent | All core controls exposed as panel parameters. |
| Rough Neon (`tx_rough`) | Animated text | 16 | 23 | `kd-rough-neon` (text) | curated-equivalent | All core controls exposed as panel parameters. |
| Burn Reveal (`tx_burn`) | Animated text | 19 | 23 | `kd-burn-reveal` (text) | curated-equivalent | All core controls exposed as panel parameters. |
| Colour Flash (`tx_flash`) | Animated text | 16 | 23 | `kd-colour-flash` (text) | curated-equivalent | All core controls exposed as panel parameters. |
| Flame Trail (`tx_flame`) | Animated text | 23 | 23 | `kd-flame-trail` (text) | curated-equivalent | All core controls exposed as panel parameters. |
| Glass sparkle (`icon3d_sparkle`) | 3D icons | 19 | 13 | `kd-ref-icon3d_sparkle` (graphic) | generated-equivalent | Shared NOOR controls; remaining scene-specific slots are edited on the generated layers. |
| Glass flame (`icon3d_flame`) | 3D icons | 19 | 13 | `kd-ref-icon3d_flame` (graphic) | generated-equivalent | Shared NOOR controls; remaining scene-specific slots are edited on the generated layers. |
| Frosted asterisk (`icon3d_asterisk`) | 3D icons | 19 | 13 | `kd-ref-icon3d_asterisk` (graphic) | generated-equivalent | Shared NOOR controls; remaining scene-specific slots are edited on the generated layers. |
| Up chevrons (`icon3d_chevrons`) | 3D icons | 19 | 13 | `kd-ref-icon3d_chevrons` (graphic) | generated-equivalent | Shared NOOR controls; remaining scene-specific slots are edited on the generated layers. |
| Three gold stars (`icon3d_stars`) | 3D icons | 19 | 13 | `kd-ref-icon3d_stars` (graphic) | generated-equivalent | Shared NOOR controls; remaining scene-specific slots are edited on the generated layers. |
| Sliding Words + Comet (`pod_words`) | Trend Style | 23 | 23 | `kd-ref-pod_words` (text) | generated-equivalent | All core controls exposed as panel parameters. |
| Bouncing Words + Sweep (`pod_bounce`) | Trend Style | 24 | 23 | `kd-ref-pod_bounce` (text) | generated-equivalent | Shared NOOR controls; remaining scene-specific slots are edited on the generated layers. |
| Building Line + Spark (`pod_buildup`) | Trend Style | 22 | 23 | `kd-ref-pod_buildup` (text) | generated-equivalent | All core controls exposed as panel parameters. |
| Click · dot wave (`click_dots`) | Cards | 26 | 13 | `kd-ref-click_dots` (graphic) | generated-equivalent | Shared NOOR controls; remaining scene-specific slots are edited on the generated layers. |
| Click · pixel glitch (`click_pixels`) | Cards | 26 | 13 | `kd-ref-click_pixels` (graphic) | generated-equivalent | Shared NOOR controls; remaining scene-specific slots are edited on the generated layers. |
| Click transition (`click_reveal`) | Transitions | 22 | 11 | `kd-ref-click_reveal` (transition) | generated-equivalent | Shared NOOR controls; remaining scene-specific slots are edited on the generated layers. |
| Glowing Title + Subtitle (`tx_glowtitle`) | Animated text | 24 | 23 | `kd-glowing-title` (text) | curated-equivalent | Shared NOOR controls; remaining scene-specific slots are edited on the generated layers. |
| Text on an Arch (`tp_arch`) | Text on a Path | 32 | 24 | `kd-ref-tp_arch` (text) | generated-equivalent | Shared NOOR controls; remaining scene-specific slots are edited on the generated layers. |
| 3D Ring Around the Person (`tp_ring`) | Text on a Path | 32 | 24 | `kd-ref-tp_ring` (text) | generated-equivalent | Shared NOOR controls; remaining scene-specific slots are edited on the generated layers. |
| Text on a Wave (`tp_wave`) | Text on a Path | 32 | 24 | `kd-ref-tp_wave` (text) | generated-equivalent | Shared NOOR controls; remaining scene-specific slots are edited on the generated layers. |
| Text Around a Circle (`tp_circle`) | Text on a Path | 32 | 24 | `kd-ref-tp_circle` (text) | generated-equivalent | Shared NOOR controls; remaining scene-specific slots are edited on the generated layers. |
| Text on a Slanted Line (`tp_line`) | Text on a Path | 32 | 24 | `kd-ref-tp_line` (text) | generated-equivalent | Shared NOOR controls; remaining scene-specific slots are edited on the generated layers. |
| Text on an S Curve (`tp_s`) | Text on a Path | 32 | 24 | `kd-ref-tp_s` (text) | generated-equivalent | Shared NOOR controls; remaining scene-specific slots are edited on the generated layers. |
| Card + Stacking Words (`pv_cardwords`) | Purple style | 34 | 23 | `kd-ref-pv_cardwords` (text) | generated-equivalent | Shared NOOR controls; remaining scene-specific slots are edited on the generated layers. |
| Stacking Words (`pv_wordstack`) | Purple style | 28 | 23 | `kd-ref-pv_wordstack` (text) | generated-equivalent | Shared NOOR controls; remaining scene-specific slots are edited on the generated layers. |
| Stacking Purple Pills (`pv_pills`) | Purple style | 30 | 23 | `kd-ref-pv_pills` (text) | generated-equivalent | Shared NOOR controls; remaining scene-specific slots are edited on the generated layers. |
| Chat Messages (`pv_chat`) | Purple style | 32 | 23 | `kd-ref-pv_chat` (text) | generated-equivalent | Shared NOOR controls; remaining scene-specific slots are edited on the generated layers. |
| Styled Lines (`pv_lines`) | Purple style | 34 | 23 | `kd-ref-pv_lines` (text) | generated-equivalent | Shared NOOR controls; remaining scene-specific slots are edited on the generated layers. |
| Purple Box & White Box (`pv_boxes`) | Purple style | 34 | 23 | `kd-ref-pv_boxes` (text) | generated-equivalent | Shared NOOR controls; remaining scene-specific slots are edited on the generated layers. |
| Title on Black & White (`pv_bwtitle`) | Purple style | 28 | 23 | `kd-ref-pv_bwtitle` (text) | generated-equivalent | Shared NOOR controls; remaining scene-specific slots are edited on the generated layers. |
| Ink & Pixel Transition (`pv_ink`) | Purple style | 10 | 23 | `kd-ref-pv_ink` (text) | generated-equivalent | All core controls exposed as panel parameters. |
| Photo in a Frame (`pv_frame`) | Purple style | 31 | 23 | `kd-ref-pv_frame` (text) | generated-equivalent | Shared NOOR controls; remaining scene-specific slots are edited on the generated layers. |
| Fluted Glass Title (`flute_card`) | Fluted Glass | 71 | 25 | `kd-flute-title` (glass) | curated-equivalent | Shared NOOR controls; remaining scene-specific slots are edited on the generated layers. |
| Fluted Glass Pill (`flute_pill`) | Fluted Glass | 71 | 25 | `kd-flute-pill` (glass) | curated-equivalent | Shared NOOR controls; remaining scene-specific slots are edited on the generated layers. |
| Fluted Glass + Picture (`flute_img_card`) | Fluted Glass | 81 | 25 | `kd-ref-flute_img_card` (glass) | generated-equivalent | Shared NOOR controls; remaining scene-specific slots are edited on the generated layers. |
| Fluted Pill + Picture (`flute_img_pill`) | Fluted Glass | 81 | 25 | `kd-ref-flute_img_pill` (glass) | generated-equivalent | Shared NOOR controls; remaining scene-specific slots are edited on the generated layers. |
| Picture Card (`ex_card`) | Explainer Style | 99 | 23 | `kd-ref-ex_card` (text) | generated-equivalent | Shared NOOR controls; remaining scene-specific slots are edited on the generated layers. |
| Note Card + Bar (`ex_note`) | Explainer Style | 99 | 23 | `kd-ref-ex_note` (text) | generated-equivalent | Shared NOOR controls; remaining scene-specific slots are edited on the generated layers. |
| Title + Glass Box List (`ex_list`) | Explainer Style | 41 | 23 | `kd-ref-ex_list` (text) | generated-equivalent | Shared NOOR controls; remaining scene-specific slots are edited on the generated layers. |
| Title + Light Streak (`ex_title`) | Explainer Style | 39 | 23 | `kd-ref-ex_title` (text) | generated-equivalent | Shared NOOR controls; remaining scene-specific slots are edited on the generated layers. |
| Glitch Cut (`ex_glitch`) | Explainer Style | 13 | 23 | `kd-ref-ex_glitch` (text) | generated-equivalent | All core controls exposed as panel parameters. |
| Pixel Burn Reveal (`pod_burnfx`) | Effects | 22 | 1 | `kd-pixel-burn` (effect) | curated-equivalent | Shared NOOR controls; remaining scene-specific slots are edited on the generated layers. |
| Pixel Burn Transition (`pod_burn`) | Trend Style | 13 | 11 | `kd-pod-pixel` (transition) | curated-equivalent | Shared NOOR controls; remaining scene-specific slots are edited on the generated layers. |
| Gold 3D Title (`t3_reveal`) | 3D Text | 34 | 23 | `kd-ref-t3_reveal` (text) | generated-equivalent | Shared NOOR controls; remaining scene-specific slots are edited on the generated layers. |
| 3D Slide Bounce (`t3_slide`) | 3D Text | 42 | 23 | `kd-ref-t3_slide` (text) | generated-equivalent | Shared NOOR controls; remaining scene-specific slots are edited on the generated layers. |
| 3D Pop (`t3_pop`) | 3D Text | 42 | 23 | `kd-ref-t3_pop` (text) | generated-equivalent | Shared NOOR controls; remaining scene-specific slots are edited on the generated layers. |
| 3D Drop (`t3_drop`) | 3D Text | 42 | 23 | `kd-ref-t3_drop` (text) | generated-equivalent | Shared NOOR controls; remaining scene-specific slots are edited on the generated layers. |
| 3D Rise (`t3_rise`) | 3D Text | 42 | 23 | `kd-ref-t3_rise` (text) | generated-equivalent | Shared NOOR controls; remaining scene-specific slots are edited on the generated layers. |
| 3D Zoom (`t3_zoom`) | 3D Text | 42 | 23 | `kd-ref-t3_zoom` (text) | generated-equivalent | Shared NOOR controls; remaining scene-specific slots are edited on the generated layers. |
| 3D Swing (`t3_swing`) | 3D Text | 42 | 23 | `kd-ref-t3_swing` (text) | generated-equivalent | Shared NOOR controls; remaining scene-specific slots are edited on the generated layers. |
| Glass 3D Title (`g3_reveal`) | Glass 3D Text | 44 | 25 | `kd-glass3d-title` (glass) | curated-equivalent | Shared NOOR controls; remaining scene-specific slots are edited on the generated layers. |
| Glass 3D Slide (`g3_slide`) | Glass 3D Text | 52 | 25 | `kd-ref-g3_slide` (glass) | generated-equivalent | Shared NOOR controls; remaining scene-specific slots are edited on the generated layers. |
| Glass 3D Pop (`g3_pop`) | Glass 3D Text | 52 | 25 | `kd-ref-g3_pop` (glass) | generated-equivalent | Shared NOOR controls; remaining scene-specific slots are edited on the generated layers. |
| Glass 3D Drop (`g3_drop`) | Glass 3D Text | 52 | 25 | `kd-ref-g3_drop` (glass) | generated-equivalent | Shared NOOR controls; remaining scene-specific slots are edited on the generated layers. |
| Glass 3D Rise (`g3_rise`) | Glass 3D Text | 52 | 25 | `kd-ref-g3_rise` (glass) | generated-equivalent | Shared NOOR controls; remaining scene-specific slots are edited on the generated layers. |
| Glass 3D Zoom (`g3_zoom`) | Glass 3D Text | 52 | 25 | `kd-ref-g3_zoom` (glass) | generated-equivalent | Shared NOOR controls; remaining scene-specific slots are edited on the generated layers. |
| Glass 3D Swing (`g3_swing`) | Glass 3D Text | 52 | 25 | `kd-ref-g3_swing` (glass) | generated-equivalent | Shared NOOR controls; remaining scene-specific slots are edited on the generated layers. |
| Floating 3D Card (`pv_card3d`) | Purple style | 41 | 23 | `kd-ref-pv_card3d` (text) | generated-equivalent | Shared NOOR controls; remaining scene-specific slots are edited on the generated layers. |
| Floating 3D Card · Swaying Camera (`pv_card3dcam`) | Purple style | 45 | 23 | `kd-ref-pv_card3dcam` (text) | generated-equivalent | Shared NOOR controls; remaining scene-specific slots are edited on the generated layers. |
| Neon Words (`pv_neon`) | Purple style | 32 | 23 | `kd-ref-pv_neon` (text) | generated-equivalent | Shared NOOR controls; remaining scene-specific slots are edited on the generated layers. |
| Glowing Word over Light (`pv_glowtitle`) | Purple style | 30 | 23 | `kd-ref-pv_glowtitle` (text) | generated-equivalent | Shared NOOR controls; remaining scene-specific slots are edited on the generated layers. |
| Cinema Band + Lines (`pv_rise`) | Purple style | 33 | 23 | `kd-ref-pv_rise` (text) | generated-equivalent | Shared NOOR controls; remaining scene-specific slots are edited on the generated layers. |
| Slam Pill (`pv_slam`) | Purple style | 23 | 23 | `kd-ref-pv_slam` (text) | generated-equivalent | All core controls exposed as panel parameters. |
| Word in a Wipe Box (`pv_wipebox`) | Purple style | 32 | 23 | `kd-ref-pv_wipebox` (text) | generated-equivalent | Shared NOOR controls; remaining scene-specific slots are edited on the generated layers. |
| Animated Backdrop (`pv_bg`) | Purple style | 13 | 23 | `kd-ref-pv_bg` (text) | generated-equivalent | All core controls exposed as panel parameters. |
| Pixel Style · Full (`px_full`) | Pixel Style | 57 | 23 | `kd-ref-px_full` (text) | generated-equivalent | Shared NOOR controls; remaining scene-specific slots are edited on the generated layers. |
| Pixel Title (`px_title`) | Pixel Style | 42 | 23 | `kd-pixel-title` (text) | curated-equivalent | Shared NOOR controls; remaining scene-specific slots are edited on the generated layers. |
| Soft-edge Video Cards (`px_cards`) | Pixel Style | 26 | 23 | `kd-ref-px_cards` (text) | generated-equivalent | Shared NOOR controls; remaining scene-specific slots are edited on the generated layers. |
| Moving Pixels (`px_pixels`) | Pixel Style | 19 | 23 | `kd-ref-px_pixels` (text) | generated-equivalent | All core controls exposed as panel parameters. |
| Fast Zoom from the Face (`px_zoom`) | Pixel Style | 19 | 23 | `kd-ref-px_zoom` (text) | generated-equivalent | All core controls exposed as panel parameters. |
| Title Rising from Behind the Speaker (`px_rise`) | Pixel Style | 62 | 23 | `kd-ref-px_rise` (text) | generated-equivalent | Shared NOOR controls; remaining scene-specific slots are edited on the generated layers. |
| Small Line + Big Word (`px_stack`) | Pixel Style | 37 | 23 | `kd-ref-px_stack` (text) | generated-equivalent | Shared NOOR controls; remaining scene-specific slots are edited on the generated layers. |
| Glowing Pixel Blocks (`px_blocks`) | Pixel Style | 22 | 23 | `kd-ref-px_blocks` (text) | generated-equivalent | All core controls exposed as panel parameters. |
| Mark Behind the Speaker + Headline (X / ✓ / ?) (`px_x`) | Pixel Style | 63 | 23 | `kd-ref-px_x` (text) | generated-equivalent | Shared NOOR controls; remaining scene-specific slots are edited on the generated layers. |
| Colour Plate + Picture + Focus Corners (`px_focus`) | Pixel Style | 49 | 23 | `kd-ref-px_focus` (text) | generated-equivalent | Shared NOOR controls; remaining scene-specific slots are edited on the generated layers. |
| Disc Behind the Speaker + Headline (`hook_circle`) | Hooks | 36 | 13 | `kd-ref-hook_circle` (graphic) | generated-equivalent | Shared NOOR controls; remaining scene-specific slots are edited on the generated layers. |
| Dotted Halo + Label (`pod_halo`) | Trend Style | 18 | 23 | `kd-ref-pod_halo` (text) | generated-equivalent | All core controls exposed as panel parameters. |
| Shake + Blur Cut (`pod_shake`) | Trend Style | 4 | 11 | `kd-pod-shake` (transition) | curated-equivalent | All core controls exposed as panel parameters. |
| Dropping Words + Name on the Eyes (`hook_stack`) | Hooks | 41 | 13 | `kd-ref-hook_stack` (graphic) | generated-equivalent | Shared NOOR controls; remaining scene-specific slots are edited on the generated layers. |
| Glowing Line with a Star (`rm_glow`) | Kader Motion | 26 | 13 | `kd-ref-rm_glow` (graphic) | generated-equivalent | Shared NOOR controls; remaining scene-specific slots are edited on the generated layers. |
| Logo from a Star (`rm_logo`) | Kader Motion | 25 | 13 | `kd-ref-rm_logo` (graphic) | generated-equivalent | Shared NOOR controls; remaining scene-specific slots are edited on the generated layers. |
| 3D Picture Wall (`rm_wall`) | Kader Motion | 38 | 13 | `kd-ref-rm_wall` (graphic) | generated-equivalent | Shared NOOR controls; remaining scene-specific slots are edited on the generated layers. |
| Glowing Folder (`rm_folder`) | Kader Motion | 57 | 13 | `kd-ref-rm_folder` (graphic) | generated-equivalent | Shared NOOR controls; remaining scene-specific slots are edited on the generated layers. |
| Glass Folder (`rm_glass`) | Kader Motion | 28 | 13 | `kd-ref-rm_glass` (graphic) | generated-equivalent | Shared NOOR controls; remaining scene-specific slots are edited on the generated layers. |
| Swapping Cards (`rm_swap`) | Kader Motion | 40 | 13 | `kd-ref-rm_swap` (graphic) | generated-equivalent | Shared NOOR controls; remaining scene-specific slots are edited on the generated layers. |
| Carousel · Ticker (`car_ticker`) | 3D Carousel | 0 | 13 | `kd-ref-car_ticker` (graphic) | generated-equivalent | All core controls exposed as panel parameters. |
| Carousel · Curve (`car_curve`) | 3D Carousel | 0 | 13 | `kd-ref-car_curve` (graphic) | generated-equivalent | All core controls exposed as panel parameters. |
| Carousel · Tunnel (`car_tunnel`) | 3D Carousel | 0 | 13 | `kd-ref-car_tunnel` (graphic) | generated-equivalent | All core controls exposed as panel parameters. |
| Carousel · Cover (`car_cover`) | 3D Carousel | 0 | 13 | `kd-ref-car_cover` (graphic) | generated-equivalent | All core controls exposed as panel parameters. |
| Carousel · Spotlight (`car_spotlight`) | 3D Carousel | 0 | 13 | `kd-ref-car_spotlight` (graphic) | generated-equivalent | All core controls exposed as panel parameters. |
| Carousel · Screens (`car_phones`) | 3D Carousel | 0 | 13 | `kd-ref-car_phones` (graphic) | generated-equivalent | All core controls exposed as panel parameters. |
| Carousel · Ring (`car_ring`) | 3D Carousel | 0 | 13 | `kd-ref-car_ring` (graphic) | generated-equivalent | All core controls exposed as panel parameters. |
| Carousel · Column (`car_column`) | 3D Carousel | 0 | 13 | `kd-ref-car_column` (graphic) | generated-equivalent | All core controls exposed as panel parameters. |
| Carousel · Arc (`car_arc`) | 3D Carousel | 0 | 13 | `kd-ref-car_arc` (graphic) | generated-equivalent | All core controls exposed as panel parameters. |
| Carousel · Drum (`car_drum`) | 3D Carousel | 0 | 13 | `kd-ref-car_drum` (graphic) | generated-equivalent | All core controls exposed as panel parameters. |
| Carousel · Cascade (`car_cascade`) | 3D Carousel | 0 | 13 | `kd-ref-car_cascade` (graphic) | generated-equivalent | All core controls exposed as panel parameters. |
| Carousel · Deck (`car_deck`) | 3D Carousel | 0 | 13 | `kd-ref-car_deck` (graphic) | generated-equivalent | All core controls exposed as panel parameters. |
| Carousel · Gallery (`car_gallery`) | 3D Carousel | 0 | 13 | `kd-ref-car_gallery` (graphic) | generated-equivalent | All core controls exposed as panel parameters. |
| Carousel · Carpet (`car_carpet`) | 3D Carousel | 0 | 13 | `kd-ref-car_carpet` (graphic) | generated-equivalent | All core controls exposed as panel parameters. |
| Carousel · Orbit (`car_orbit`) | 3D Carousel | 0 | 13 | `kd-ref-car_orbit` (graphic) | generated-equivalent | All core controls exposed as panel parameters. |
| Carousel · Wall (`car_wall`) | 3D Carousel | 0 | 13 | `kd-ref-car_wall` (graphic) | generated-equivalent | All core controls exposed as panel parameters. |
| Kashida Reveal (`rawi_kashida`) | Animated text | 12 | 23 | `kd-kashida-reveal` (text) | curated-equivalent | All core controls exposed as panel parameters. |
| Cut the Silences (`silence_cut`) | Captions | 0 | 0 | — | equivalent — Removes supplied silence ranges from the selected layer. Silence detection itself is external. | No panel controls in the reference. |
| Skin Smoothing (`rawi_skin`) | Effects | 2 | 1 | `kd-skin` (effect) | curated-equivalent | Shared NOOR controls; remaining scene-specific slots are edited on the generated layers. |
| Kader Shadow (`st_shadow`) | Effects | 0 | 1 | `kd-shadow` (effect) | curated-equivalent | All core controls exposed as panel parameters. |
| Safe zones (`st_safezone`) | Motion tools | 0 | 0 | — | equivalent — Title/action safe guides, thirds and centre marks as non-rendering guide layers. | No panel controls in the reference. |
| Before / After (`st_compare`) | Motion tools | 0 | 0 | — | equivalent — Animated before/after divider with desaturated before layer and editable controls. | No panel controls in the reference. |
| Speed ramp (`st_ramp`) | Motion tools | 0 | 0 | — | equivalent — Time Remapping speed ramp with editable keys and easing. | No panel controls in the reference. |
| Audio wave (`st_audioviz`) | Motion tools | 0 | 0 | — | equivalent — Audio Spectrum visualiser linked to the selected audio layer. | No panel controls in the reference. |
| Organize the project (`st_organize`) | Motion tools | 0 | 0 | — | equivalent — Project organiser creates composition, footage, audio, solid and other folders. | No panel controls in the reference. |
| Clean the cache (`st_cache`) | Motion tools | 0 | 0 | — | equivalent — Purges After Effects media and image caches through app.purge. | No panel controls in the reference. |
| Useful plug-ins (`st_plugins`) | Motion tools | 0 | 0 | — | equivalent — In-panel plug-in directory lists native, bundled Cycore and optional third-party tools. Nothing is bundled or resold. | No panel controls in the reference. |
| Beat markers (`st_beats`) | Motion tools | 0 | 0 | — | equivalent — BPM and offset beat-marker generator. After Effects exposes no audio-sample API, so waveform detection is not claimed. | No panel controls in the reference. |
| Music ducking (`st_duck`) | Motion tools | 0 | 0 | — | equivalent — Edit-based music ducking writes audio-level keyframes around selected voice layers. Waveform-accurate ducking remains an optional Premiere/Audition workflow. | No panel controls in the reference. |
| Auto zoom on speech (`st_autozoom`) | Motion tools | 0 | 0 | — | partial — Transcript-segment, marker and interval auto zoom are implemented. Automatic speech detection itself requires an external speech service. | No panel controls in the reference. |
| Frame still (`st_frame`) | Motion tools | 0 | 0 | — | equivalent — Saves the current frame as a PNG through comp.saveFrameToPng. | No panel controls in the reference. |
| Animated charts (`st_chart`) | Motion tools | 0 | 0 | — | equivalent — CSV-driven animated bar chart with editable bars, labels and value text. | No panel controls in the reference. |

## Implementation status

- 300 of 303 components have a real, independently implemented NOOR equivalent.
- `st_autozoom` is **partial**: transcript-segment, marker and interval auto zoom are implemented, but automatic speech detection requires an external speech service.
- `music_library` and `sfx_library` are **documented alternatives**: the original audio assets are proprietary and are not redistributed. The panel lists legal free sources.
- `auto_captions`, `auto_edit` and `silence_cut` are implemented from a supplied transcript or timing ranges. Speech-to-text and waveform silence detection remain external optional workflows.
- All 17 reference utility/AI-edit components have a host-side implementation or directory equivalent: safe zones, before/after, speed ramp, audio spectrum, organiser, cache purge, plug-in directory, beat markers, ducking, auto zoom, frame still, chart, captions, transcript edit, silence cut, motion curves and camera-log grading.
- Control depth: 10,841 NOOR parameter instances across 639 presets and 59 shared ids, versus 10,633 reference instances and 1,414 scene-specific slot ids. The reference ids repeat concepts such as `accent1..3` and `bar1..2`; NOOR uses shared semantic controls and leaves per-object edits to the generated layers. See `Control-Depth-Analysis.md`.
- No result here is a real After Effects test. The extension was not run inside AE; see `TESTS/AE-VERIFICATION.md`.
