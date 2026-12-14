# Gutter — UI kit, states, animations (spec from Figma)

Source file `WINXFW2nTM7zYwd5dGgm1T`. Frames: Animations `9629:7805`, States `9637:7805`, UI kit 1440 `9599:7682` (+ 1024 `9655:8210`, 768 `9655:8070`, 390 `9655:7939`).
Screenshots: `claude/figma/gutter-animations-annotations.png`, `claude/figma/gutter-states.png`.

---

## 1. Анимации · Gutter (`9629:7805`) — VERBATIM

Intro: «Все аннотации главной в одном месте, по порядку блоков. Одинаковы для 1440 / 1024 / 768 / 390; что меняется на касании — последней строкой пункта.»

(Blocks in vertical order on the frame. Note: «Прелоадер» sits first, at y=307, above «Первый экран».)

### Прелоадер
- • Белый экран, слева внизу счётчик 0→100 (Display), справа вверху «Issue 14 · November 2026», внизу лента загрузки 64 px на всю ширину.
- • Лента заполняется слева направо и по ходу меняет цвет по нашим токенам: 0–33% Pink, 33–66% Tomato, 66–100% Riso Blue; каждый отрезок остаётся своим цветом, получается трёхцветная полоса. Прогресс — реальная загрузка шрифтов и первого экрана, минимум 1.2 с.
- • На 100%: счётчик и лента уезжают вниз (y +100%), 0.6 с, ease-out (0.22, 1, 0.36, 1); экран гаснет, сразу стартует анимация первого экрана.
- • На всех брейкпоинтах одинаково (фреймы Preloader · 1440 / 1024 / 768 / 390). reduced motion: без счёта, просто fade 0.3 с.

### Первый экран
- • Хедер: томатная полоса и чёрный блок лого — opacity 0→1, y −8→0, 0.5 с, ease-out (0.22, 1, 0.36, 1); пункты меню — stagger 60 мс.
- • «Out loud»: по строкам снизу из маски (y 100%→0), 0.8 с, stagger 120 мс.
- • Лейбл «Issue 14», ссылка и оглавление — opacity 0→1, y 16→0 после заголовка, задержка 300 мс; строки оглавления — stagger 60 мс, линии рисуются слева направо (scaleX 0→1).
- • Фото раскрывается снизу вверх (clip-path inset 100%→0), 1 с, затем медленный наезд scale 1.06→1 за 8 с.
- • Розовая рамка обводится от верхнего таба по часовой, 0.8 с; тексты табов — fade 0.3 с в конце.
- • Буква G: полосы въезжают по одной сверху (y −24→0, opacity), stagger 80 мс, после рамки.
- • Касание / 1024 и ниже: то же, без наезда фото.

### Ссылки и Subscribe +
- • Ховер: подчёркивание 4 px уезжает вправо (scaleX 1→0, origin справа), через 0.1 с новое выезжает слева; 0.4 с каждое. Стрелка → сдвигается на 4 px.
- • Пункты меню в хедере — то же подчёркивание, 2 px.
- • Касание: ховера нет, сразу переход.

### Хедер при скролле
- • Хедер липкий. Скролл вниз — уезжает вверх (y −100%), скролл вверх — возвращается; 0.3 с, ease-out.
- • Над Hero хедер всегда виден.

### Меню (768 / 390)
- • Menu → Close: crossfade 0.2 с.
- • Экран меню выезжает сверху (y −100%→0), 0.5 с, ease-out; розовая рамка обводится по контуру 0.6 с.
- • Пункты Stories / Authors / Archive — y 24→0, opacity, stagger 60 мс после рамки; табы — fade в конце.
- • Закрытие — в обратном порядке, 0.3 с. Esc и тап по Close закрывают.

### 02 Stories
- • Цитата редактора — по строкам снизу из маски, stagger 80 мс.
- • Фото главной истории раскрывается снизу вверх (clip-path), 0.9 с; внутри фото параллакс 0.9 от скорости скролла.
- • Строки 02–03: линии рисуются слева направо (scaleX 0→1), 0.6 с; текст строки — y 16→0, opacity, stagger 80 мс.
- • Ховер по строке: фото scale 1.04, заголовок подчёркивается, курсор «Read →»; 0.3 с.
- • Касание / 1024 и ниже: без ховера и параллакса.

### 03 и 06 · бегущие строки
- • Бесконечная лента влево, 40 px/с. Скорость растёт от скорости скролла (до ×3), направление меняется вместе со скроллом; после остановки возвращается к 40 px/с за 0.6 с.
- • Ховер — лента останавливается.
- • Касание: та же лента, без паузы.

### 04 Topics
- • Ячейки появляются по очереди: opacity 0→1, scale 0.98→1, stagger 60 мс.
- • Ховер: ячейка заливается Pink, 0.3 с; точка рубрики 10→14. В макете ячейка People показана в ховере.
- • Касание: заливки нет, тап сразу открывает рубрику.

### 05 Latest · спираль
- • Колонна-цилиндр по центру, перспектива 2000, наклон камеры X −10°, Z −6°. 36 карточек, шаг 40° по кругу и 22 px по высоте (4 витка). Каждая карточка изогнута по дуге цилиндра (WebGL, plane 32×1 сегмента, текстура — постер карточки), задние стороны скрыты.
- • Радиус и карточки: 1440 — R 400, 240×176; 1024 — R 320, 200×140; 768 — R 270, 170×124; 390 — R 140, 120×88 (подписи на карточках скрыты).
- • Простой: колонна вращается по Y, 360° за 24 с, linear.
- • Скролл: скорость прибавляется к вращению (угол += скорость × 0.15), инерция lerp 0.08; колонна едет вдоль спирали — при скролле вниз карточки поднимаются.
- • Драг: курсор grab, горизонтальный драг крутит колонну, после отпускания инерция 1.2 с, ease-out.
- • Ховер карточки: +24 по Z, scale 1.04, 300 мс, ease-out (0.22, 1, 0.36, 1); курсор «Read →». Клик открывает пост.
- • Подписи «Latest», «Scroll to spin», «6 new posts» стоят на месте. Значок у «Scroll to spin» делает один оборот при входе блока в экран, 0.8 с.
- • Касание: авто-вращение + свайп крутит, ховера нет.

### 07 Archive
- • 1440 и 1024: блок закрепляется на высоту экрана (pin), вертикальный скролл двигает карточки влево; длина пина = ширина ленты − ширина экрана.
- • Полосы на обложках смещаются по X в разные стороны (±24 px) от прогресса скролла.
- • Ховер карточки: scale 1.02, 0.3 с, полосы буквы расходятся на ±6 px; курсор «Open →».
- • 768 и 390: без пина — свайп-ряд со snap к карточке, следующая выглядывает справа.

### 08 Footer
- • Колонки появляются по очереди, stagger 60 мс; плитки — y 24→0, opacity, stagger 60 мс.
- • Поле email: линия под полем Line → Ink при фокусе, 0.2 с.
- • Back to top: плавный скролл к началу, 1.2 с.
- • 1440 и 1024 — футер на весь экран; 768 и 390 — по контенту.

### Общие правила
- • Блок появляется, когда вошёл в экран на 15%; один раз.
- • Только transform и opacity, без перерисовки размеров.
- • Ховеры только на устройствах с мышью: (hover: hover) and (pointer: fine).
- • prefers-reduced-motion: всё сразу видно, спираль — статичный кадр как в макете, ленты стоят.

### Плейсхолдеры — заменить под клиента
Всё ниже выдумано и звучит правдоподобно, но не настоящее:
- • Издание: Gutter, Issue 14 · November 2026, редактор Jonas Wirth, hello@gutter.mag, следующий номер — Sunday, 6 December.
- • Истории: Karaoke on a Tuesday (De Kroon, Rotterdam; Mara Lindqvist, Tomás Ibarra), Bread for twelve (Daniel Osei, Leeds), The choir that can’t sing (Ines Carvalho, Lisbon; Lea Brandt).
- • Цифры: 3 stories · 35 min · 7 contributors · 86 photos; посты в рубриках 48 / 36 / 29 / 31 / 22 / 17; 6 new posts; 13 past issues.
- • Карточки Latest: Lunch with a lighthouse keeper, Ten shirts, one year, A shop that only sells left gloves и др.
- • Архив: Nº 13 Second hand (October 2026), Nº 12 Night shift (September 2026), Nº 11 Weather (August 2026).
- • Все фото — заглушки, подставляются позже.

### Quick motion token table (derived, not in Figma)
| token | value |
|---|---|
| ease-out (main) | `cubic-bezier(0.22, 1, 0.36, 1)` — used everywhere "ease-out" is stated |
| stagger S / M / L | 60 ms / 80 ms / 120 ms |
| hover | 0.3 s (links underline: 0.4 s each half, gap 0.1 s; email line: 0.2 s) |
| reveal trigger | 15 % in view, once |
| marquee | 40 px/s, ×3 max with scroll velocity, recover 0.6 s |
| helix idle | 360° / 24 s linear; scroll add = v × 0.15, lerp 0.08; drag inertia 1.2 s |
| preloader min | 1.2 s; exit 0.6 s; reduced motion fade 0.3 s |
| back to top | 1.2 s smooth scroll |
| No spring parameters anywhere in the frame — all tweens. |

---

## 2. States · hover / focus / active (`9637:7805`)

Header text (verbatim): «Состояния интерактивных элементов» / «Одинаковые на всех брейкпоинтах. На касании ховера нет: тап сразу открывает. Focus — только с клавиатуры (:focus-visible), рамка Riso Blue 2 px, отступ 4.»
Kit 1440 «States» block adds: «Focus — только с клавиатуры (:focus-visible): рамка Riso Blue 2 px, отступ 4, скругление по форме элемента.» / «Hover — только на устройствах с мышью; на касании тап сразу делает действие.»

Columns: Default · Hover · Focus (клавиатура) · Active / выбрано.

**General focus ring rule:** Figma draws a 2 px inside-stroke box whose OUTER edge is 4 px outside the element (e.g. 216×47 link → 224×55 ring). CSS equivalent: `outline: 2px solid var(--riso-blue); outline-offset: 2px;`. Ring radii used in Figma: link 2, header item 2, footer link 2, email field 4, topic cell 8, Latest card 6 (card r 4), Archive card 20 (card r 16).

### Ссылка (Read the issue, See all posts, All 13 issues, Subscribe +)
- Default: Title L text + "→" glyph (text, not icon), gap 12, underline 4 px Ink full width.
- Hover (frame mid-animation): underline is a 108 px segment starting at x=108 (i.e. half-width, travelling). Text unchanged colour. Note: «Hover: линия уезжает вправо и выезжает слева, стрелка → сдвигается на 4 px. Active: линия Tomato, пока кнопка нажата.»
- Focus: ring Riso Blue 2 px, radius 2, box 224×55 at (−4,−4) around the 216×47 link (text 31 + gap 12 + line 4).
- Active (:active): underline colour Tomato `#ff5a36`, 4 px.

### Пункт меню в хедере (Stories, Authors, Archive на томатной полосе)
- Bar Tomato, text Paper, Title L.
- Hover: underline 2 px Paper, width = text width (92 for "Stories"), top at text-top + 33 (text line 31 → 2 px below baseline box). «Hover: подчёркивание 2 px Paper слева направо, 0.3 с. Active: текущий раздел подчёркнут всегда.»
- Focus: ring **Paper** (white) 2 px, radius 2, 100×39 around text (−4 offset) — not Riso Blue on the tomato bar.
- Active (current section): same 2 px Paper underline, permanent.

### Ссылка в футере (Privacy policy, Instagram, Back to top)
- Label style (Red Hat Mono 14/21, +4 %, caps), Ink, "→" glyph.
- Hover: underline 1 px Ink, width = text width (149), at y=21 (directly under the line box, offset 0).
- Focus: Riso Blue ring 2 px, radius 2, 157×29 (−4).
- Active: text Muted `#6b6b6b`. «Hover: подчёркивание 1 px. Active: текст Muted.»

### Ячейка Topics (6 рубрик, формы как на странице) — shown 390 size 175×120
- Default: 1 px Ink border, half-round side r 60 (shape varies per cell as on page), transparent fill. Dot 10 px Tomato.
- Hover: fill Pink; dot 10 → 14 (grows around its centre: 42.5→40.5, 71.5→69.5). 0.3 s.
- Focus: Riso Blue ring 2 px, radius 8, 183×128 (−4) — rectangular ring with r 8, NOT following the half-round shape.
- Active (open topic): fill Pink stays, dot back to 10.
- «Hover: заливка Pink, 0.3 с, точка рубрики 10 → 14. Active — открытая рубрика: заливка Pink остаётся.»

### Карточка Latest (карточки в спирали) — 240×176, Surface, r 4
- Contents: Tag Pink (px 8 / py 4, no radius in this instance) at 16/16; photo placeholder 80×80 multiply at 80/48.
- Hover (2D representation): card lifted 8 px up (top 954 vs 962) — stands in for "+24 Z, scale 1.04"; cursor pill «Read →» (Ink bg, Paper Label text, px 12 py 4, r 16) at card bottom-right area.
- Focus: Riso Blue ring 2 px, radius 6, 248×184 (−4).
- Active: opacity 0.85.
- «Hover: карточка выезжает на 24 по Z и scale 1.04, 0.3 с; курсор «Read →». Клик открывает пост.»

### Карточка Archive (Прошлые номера) — 390 card 300×360 (1440: 670×473)
- Card Paper, r 16, padding 16. Titles Title L (390: 22/25). Left panel = letter panel SVG 130×272 r 12 (Surface + sliced "S"); right = cover 130×272 r 12 Line bg with two bands: Ink 33 h at x +12, Tomato 22 h at x −10 (shifted bands).
- Hover: (visual identical in static) + cursor pill «Open →». Focus: ring 2 px Riso Blue, radius 20, 308×368 (−4). Active: none.
- «Hover: scale 1.02, полосы буквы расходятся на ±6 px, курсор «Open →». Показана карточка 390 (300 × 360); на 1440 — 670 × 473. Active нет: клик сразу открывает номер.»

### Поле email (Подписка в футере)
- Default: placeholder «Your email» Muted Label; line 1 px Ink at y 29; «Subscribe →» Ink Label at y 46. Total h 67.
- Hover: line Muted 1 px.
- Focus: line Ink **2 px** + Riso Blue ring 2 px, r 4, 248×38 around input row only (y −4..34: wraps text row + line, not Subscribe).
- Filled: value text Ink, line Ink 2 px.
- «Hover: линия Muted. Focus: линия Ink 2 px + рамка. Заполнено: текст Ink.»
- ⚠ Conflict: Animations frame says «линия под полем Line → Ink при фокусе», but kit Default line is Ink 1 px (not Line). Use Ink 1 px default per kit/states.

---

## 3. UI kit 1440 (`9599:7682`) — components

Two families: Schibsted Grotesk (everything), Red Hat Mono (labels). Arrow «→» is a **text glyph** in all components (no icon asset).

### Link · accent `9599:7838`
- Flex column, gap 12, align start, width = text.
- Text: Title L — Schibsted Grotesk Medium 28/31, letter-spacing −1 % (−0.28 px), Ink, «Read the issue →».
- Underline: 4 px Ink, full width, 12 px below the line box (i.e. underline top = text box + 12).
- Responsive: font follows Title L var (1024 26/29, 768 24/27, 390 22/25); underline 4 & gap 12 unchanged (kit says links stay as 1440).

### Tag · topic `9599:7850` (variants Tomato / Pink / Blue / Outline)
- padding 2 px vertical, 8 px horizontal; radius 2; Label text (Red Hat Mono Medium 14/21, +4 % = 0.56 px, uppercase). Height 25.
- Tomato: bg `#ff5a36`, text Ink («Places»). Pink: bg `#ffade2`, text Ink («People»). Blue: bg `#3255ff`, text **Paper** («Music»). Outline: 1 px Ink border, no fill, text Ink («Food»).
- Note: the tag inside Latest cards (States frame) is py 4, no radius — differs from kit.

### Field · email `9599:7852`
- 210×67 in kit (footer: 231 @1024, 354 @768, 350 @390 — stretches to column).
- «Your email» Label Muted at top 0; underline 1 px Ink at top 29 (left/right 0); «Subscribe →» Label Ink at top 46. Radius 0.

### Topic cell `9599:7863` (Default / Hover)
- 1440: 440×200, 1 px Ink border, radius 100 on the **left** side (tl/bl) in kit; on page the shape varies per cell (States shows right-side r 60 at 175×120).
- Name: H3 (44/45, −2 %), centred (left 50%−69, top 50%−39). Count: Label «48 posts», centred, top 50%+18.
- Hover: fill Pink. (Dot not present in kit variant; dot 10/14 Tomato seen in States.)
- Sizes: 1024 cells 160 high; 768 cells 160 high, 2×3; 390 175×120, r 60, 2×3.

### Strip · marquee `9599:7865`
- 940×64 (full width on page), bg Pink, overflow hidden; text Label Ink, left 40, vertically centred (top 50%−10). Content «Out loud · Issue 14 · November 2026 · …» repeated with « · » separators.

### Photo · placeholder `9599:7868`
- Surface `#f1f1ef` bg, overflow clip; centred 96×96 placeholder image (`/assets/ui/placeholder-photo.png`, 612×612 PNG) with `mix-blend-mode: multiply`. Kit sample 300×200; in Latest card 80×80.
- Radius 0 by default.

### Radius scale
r 0 fields/buttons/rows · r 2 tags · r 4 cards in Latest · r 12 archive panels · r 16 archive cards · r 24 hero frame window · r 100 topic cells (390: 60). (Swatch for 100 drawn with 40.)

### Colour (variables)
Paper `#ffffff` · Ink `#111111` · Muted `#6b6b6b` · Surface `#f1f1ef` · Line `#dcdcda` · Tomato `#ff5a36` · Pink `#ffade2` · Riso Blue `#3255ff`. «Tomato — Places, Objects; Pink — People, Style, Food; Blue — Music. No other colours.»

### Typography variables («Gutter · Responsive» collection, size/line px)
| style | weight | ls | 1440 | 1024 | 768 | 390 |
|---|---|---|---|---|---|---|
| Display | SemiBold 600 | −6 % | 144/128 | 104/92 | 88/80 | 64/56 |
| H1 | SemiBold 600 | −5 % | 86/86 | 64/64 | 56/56 | 40/40 |
| H2 | Medium 500 | −3 % | 60/62 | 48/49 | 40/41 | 32/33 |
| H3 | Medium 500 | −2 % | 44/45 | 36/37 | 32/33 | 28/29 |
| Title L | Medium 500 | −1 % | 28/31 | 26/29 | 24/27 | 22/25 |
| Title M | Medium 500 | −1 % | 22/26 | 22/26 | 20/24 | 20/24 |
| Body L | Regular 400 | 0 | 20/29 | 20/29 | 18/26 | 18/26 |
| Body M | Regular 400 | 0 | 17/26 | 17/26 | 16/24 | 16/24 |
| Body M Medium | Medium 500 | 0 | 17/26 | (not in var defs) | — | — |
| Body S | Regular 400 | 0 | 14/21 | 14/21 | 14/21 | 14/21 |
| Label (Red Hat Mono, caps) | Medium 500 | +4 % | 14/21 | 14/21 | 14/21 | 14/21 |
Letter-spacing values in Figma styles are percentages (−6 = −6 %).

### Spacing
Kit 1440: «Even scale only. 20 is the gutter and margin. Blocks: 128 top and bottom; between two white blocks the gap is 128 (64 + 64). Label → heading 24, heading → text 20, header → content 64, text → link 32, rule → numbers 32, list rows 16 / text / 16.»
Scale 12 16 20 24 32 40 48 56 64 80 96 (112 on adaptive kits) 128.
- 1024: header 84, header → label 56, label → heading 24, heading → text 20, block header → content 56, between blocks 112 (Topics → Latest 56+56). Archive cards padding 16. Footer top 32, bottom 24. Full-screen Hero/Archive/Footer exactly 768.
- 768: header 72, header → label 48, label → heading 20, heading → text 16, block header → content 48, between blocks 96 (48+48). Archive padding 16. Footer top 32, bottom 32, 96 between groups. Hero exactly 1024; Archive/Footer follow content.
- 390: header 64, header → label 40, label → heading 16, heading → text 16, block header → content 40, between blocks 80 (40+40). Archive padding 16. Footer top 24, bottom 24, 80 between groups. Hero exactly 844; Archive/Footer follow content.

### Layout / grid
- ⚠ 1440 kit text says «12 columns × 95, gutter 20, margins 40 (x = 40 + 115k)» while the spacing text says «20 is the gutter and margin»; adaptive kits all use margin 20.
- 1024: 12 col, margin 20, gutter 20, content 984; col starts 20/104/187/271/355/438/522/606/689/773/857/940; thirds 315/314/315, halves 482.
- 768: 8 col, margin 20, gutter 20, content 728; col starts 20/114/207/301/394/488/581/675; halves 354.
- 390: 4 col, margin 20, gutter 20, content 350; halves 165.
- Per-breakpoint block notes — 1024: Hero text+TOC cols 1–6, photo 7–12, pink frame 20/24, tabs 32; Stories feature photo cols 6–12, row photo 60; Topics 3×2 cells 160 high; Latest 200×140 R 320; Archive 3 cards pinned. 768: centred block headers & hero text (footer excluded); hero photo full width under link, frame 20/24, tabs 32; Stories row photo 96 left, text from col 2; Topics 2×3, 160 high; Latest 170×124 R 270; Archive swipe, cards 600×424. 390: same centring; frame 16/16, tabs 24; Stories photo 96, number+minutes right, text below; Topics 2×3 175×120 r 60; Latest 120×88 R 140, captions hidden; Archive swipe 300×360.
- Header heights: 1440 (see page) / 1024 84 (nav centred, Subscribe + right) / 768 72 (Logo, Menu, Subscribe +) / 390 64 (Logo, Menu).

### Exceptions (verbatim, «Решено с Дианой, не править»)
- Display «Out loud» выровнен по букве, а не по рамке текста.
- Бегущие строки и карточки Archive уходят за край — скролл.
- Хедер: белый текст на Tomato — 3.1:1. На 1440–768 текст 24–28 px (крупный, норма 3); на 390 «Menu» / «Close» 22 px — решение Дианы, чёрный нечитабелен.

---

## Assets (`public/assets/ui/`)
- `placeholder-photo.png` — already existed (identical to Figma export, 612×612).
- `dot-tomato.svg` — already existed; identical to the 10 px Food dot.
- `dot-tomato-14.svg` — NEW, hover dot 14×14 `#FF5A36` (or just scale the 10 px one).
- `letter-panel-issue13.svg` — NEW, Archive card left panel 130×272, Surface r 12 with sliced "S" Ink (Issue 13).
- Arrow → and ↑ are text glyphs; no icon file needed.
