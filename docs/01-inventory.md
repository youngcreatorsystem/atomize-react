# Fase 1 — Inventario del kit Atomize PRO 3.0

> Generato da `tools/figma/build-inventory-doc.mjs` a partire dalla copia locale del file Figma. Non modificare a mano: rilancia `pnpm figma:inventory`.

## 1. Numeri

- Pagine Figma: 54 · component set: 79 · componenti singoli: 200 (di cui 175 icone)
- Variabili: 526 in 8 collezioni · stili: 69 testo, 29 effetto, 9 fill, 5 griglia
- Componenti React previsti: 86 (+ Icon) · template: 12

## 2. Componenti

### Atoms

| Figma | React | Blocco | Varianti | Stati | Proprietà (`?` bool, `⇄` swap) | Dipende da |
|---|---|---|---|---|---|---|
| `avatar` (18) | Avatar | A1 | **Type**: image, text, icon<br>**Size**: xxs, xs, sm, md, lg, xl | — | Icon?, Status?, Select_icon⇄ | Status, Icon |
| `Button` (160) | Button | A1 | **Type**: primary, primary_light, secondary, tertiary, quaternary, neutral, flat, primary_flat<br>**Size**: xs, sm, md, lg, xl | default, hover, focus, disabled | Left_icon?, Right_icon?, Secondary_text?, Primary_text?, Left?, Text?, Right?, Image?, Select_left_icon⇄, Select_right_icon⇄ | —Icon |
| `Button_danger` (100) | Button tone="danger" | A1 | **Type**: primary, primary_light, secondary, tertiary, quaternary<br>**Size**: xs, sm, md, lg, xl | default, hover, focus, disabled | Left_icon?, Right_icon?, Secondary_text?, Primary_text?, Left?, Text?, Right?, Image?, Select_left_icon⇄, Select_right_icon⇄ | —Icon |
| `Button_success` (100) | Button tone="success" | A1 | **Type**: primary, primary_light, secondary, tertiary, quaternary<br>**Size**: xs, sm, md, lg, xl | default, hover, focus, disabled | Left_icon?, Right_icon?, Secondary_text?, Primary_text?, Left?, Text?, Right?, Image?, Select_left_icon⇄, Select_right_icon⇄ | —Icon |
| `Chip` (30) | Chip | A1 | **Type**: unselected, selected<br>**Size**: xs, sm, md | default, hover, focus, disabled, drag | Left_icon?, Right_icon?, Secondary_text?, Primary_text?, Left?, Text?, Right?, Image?, Select_left_icon⇄, Select_right_icon⇄ | —Icon |
| `Chip_special` (30) | Chip avatar={…} | A1 | **Type**: unselected, selected<br>**Size**: xs, sm, md | default, hover, focus, disabled, drag | Right_icon?, Secondary_text?, Primary_text?, Text?, Right?, Select_right_icon⇄ | avatar, Icon |
| `Divider_horizontal` (6) | Divider orientation="horizontal" | A1 | **align**: bottom, center, top<br>**ends**: pointed, rounded | — | — | — |
| `Divider_vertical` (6) | Divider orientation="vertical" | A1 | **align**: right, center, left<br>**ends**: pointed, rounded | — | — | — |
| `Feature_icon` (35) | FeatureIcon | A1 | **Type**: primary, primary_light, primary_flat, secondary, tertiary, quaternary, neutral<br>**Size**: xs, sm, md, lg, xl | — | Select_icon⇄ | —Icon |
| `Icon_button` (160) | IconButton | A1 | **Type**: primary, primary_light, secondary, tertiary, quaternary, neutral, flat, primary_flat<br>**Size**: xs, sm, md, lg, xl | default, hover, focus, disabled | Select_icon⇄ | —Icon |
| `Indicator` (3) | Indicator | A1 | — | active, active_2, inactive | — | — |
| `Link` (30) | Link | A1 | **Type**: primary, secondary<br>**Size**: xs, sm, md, lg, xl | default, hover, disabled | Left_icon?, Right_icon?, Left?, Text?, Right?, Select_left_icon⇄, Select_right_icon⇄ | —Icon |
| `Logo` (1) | Logo | A1 | — | — | — | Logomark, Logotype |
| `Logomark` (5) | Logomark | A1 | **type**: naked, default, atomize_mark_plus, atomize_mark_custom, placeholder | — | — | — |
| `Logotype` (1) | Logotype | A1 | — | — | — | — |
| `Status` (8) | Status | A1 | **Type**: success, warning, danger, disabled<br>**Outline**: True, False | — | — | — |
| `Tag` (81) | Tag | A1 | **Type**: primary, primary_light, secondary, tertiary, neutral, info, success, warning, danger<br>**Size**: xs, sm, md | default, hover, disabled | Left_icon?, Right_icon?, Secondary_text?, Primary_text?, Left?, Text?, Right?, Image?, Select_left_icon⇄, Select_right_icon⇄ | —Icon |
| `Tag_special` (54) | Tag avatar={…} | A1 | **Type**: primary_light, primary, secondary, tertiary, neutral, info, success, warning, danger<br>**Size**: sm, md | default, hover, disabled | Right_icon?, Secondary_text?, Primary_text?, Text?, Right?, Select_right_icon⇄ | avatar, Icon |
| `Checkbox` (21) | Checkbox | A2 | **Size**: sm, md, lg | unchecked, hover, checked, checked_focused, disabled, indeterminate, indeterminate_disabled | — | — |
| `Digit_input` (9) | DigitInput | A2 | — | default, hover, default_dark, hover_dark, filled, filled_dark, active, danger, disabled | — | — |
| `Hint_label` (3) | HintLabel | A2 | **Size**: sm, md, lg | — | Support_text?, Icon?, Select_icon⇄ | —Icon |
| `Input_cell` (15) | Input / Textarea | A2 | **Type**: default, default_with_button, textarea<br>**Size**: xs, sm, md, lg, xl | — | Left_icon?, Right_icon?, Secondary_text?, Primary_text?, Left?, Text?, Right?, Image?, Select_left_icon⇄, Select_right_icon⇄ | Button, Icon |
| `Input_cell_special` (12) | FloatingInput | A2 | **Type**: default, default_with_button, textarea<br>**Size**: md, lg | resting, focused | Left_icon?, Right_icon?, Secondary_text?, Left?, Right?, Image?, Select_left_icon⇄, Select_right_icon⇄, Label_support_text? | Button, Icon |
| `Input_label` (3) | InputLabel | A2 | **Size**: sm, md, lg | — | Support_text?, Icon?, Select_icon⇄ | —Icon |
| `Project_status` (4) | ProjectStatus | A2 | **status**: in_progress, completed, deprecated, experimental | — | — | — |
| `Radio` (10) | Radio | A2 | **Size**: sm, md | inactive, hover, active, active_focused, disabled | — | — |
| `Scroller` (2) | Scroller | A2 | **Type**: vertical, horizontal | — | — | — |
| `Toggle` (20) | Toggle | A2 | **Type**: switch_OFF, switch_ON, switch_ON_focused, switch_OFF_disabled, switch_ON_disabled<br>**Size**: sm, md, lg, mobile | — | — | — |
| `Keyboard_key` (8) | KeyboardKey | A3 | **Type**: default, small, small_blue, numeric+ABC, symbols, emoji, key_emoji, key_emoji_solid | — | secondary_text? | — |
| `Modal_dragger` (1) | ModalDragger | A3 | — | — | — | — |
| `Modal_overlay` (1) | ModalOverlay | A3 | — | — | — | — |
| `Nav_indicator` (1) | NavIndicator | A3 | — | — | Dot_4?, Dot_3? | Indicator |
| `Network` (9) | Network | A3 | **Select_network**: arbitrum, base, ethereum, gnosis, optimism_mainnet, sol, zircuit, sui, aptos | — | — | — |
| `Payment_method` (4) | PaymentMethod | A3 | **Select_method**: apple_pay, g_pay, mastercard, visa | — | — | — |
| `Pepemoji` (32) | Pepemoji | A3 | **Select**: angry, banana, batman, burger, burn, cheer, cry, crypto_down, crypto_up, cute, dance, drink, fuck_off, gift, happy, heart, high, hmm, holiday, laugh, love, maniac, money, no, party, plan, pray, shy, stoner, tease, thug, yes | — | — | — |
| `QR_code` (2) | QRCode | A3 | **Type**: round, square | — | — | — |
| `Status_bar` (1) | StatusBar | A3 | — | — | — | — |
| `Token` (20) | Token | A3 | **Select_token**: aave, btc, dai, eth, gno, ripple, usdc, usdt, uni, 1inch, cow, trx, busd, sol, pepe, aixbt, wbtc, zrc, degen, compound | — | — | — |
| `Wallet` (6) | Wallet | A3 | **Select wallet**: Coinbase, Metamask, Phantom, Rainbow, Trust, WalletConnect | — | — | — |

### Molecules

| Figma | React | Blocco | Varianti | Stati | Proprietà (`?` bool, `⇄` swap) | Dipende da |
|---|---|---|---|---|---|---|
| `Avatar_group` (5) | AvatarGroup | M1 | **Size**: xs, sm, md, lg, xl | — | — | avatar, Button |
| `Button_group` (10) | ButtonGroup | M1 | **Type**: Combined, Spaced_out<br>**Size**: xs, sm, md, lg, xl | — | Button_2?, Button_3?, Button_4?, Button_5? | Button |
| `Checkbox_label` (4) | CheckboxField | M1 | **Size**: sm, md<br>**Direction**: left, right | — | Description? | Checkbox |
| `Dropdown` (16) | Select | M1 | **Auto_layout**: FALSE, TRUE | default, default_dark, hover, focus, primary_light, active, danger, disabled | Input_label?, Input_hint? | Input_label, Input_cell, Hint_label |
| `Dropmenu` (1) | Menu | M1 | — | — | Search?, Scroller? | List, Input_field, Divider_horizontal, Scroller |
| `Icon_button_group` (5) | IconButtonGroup | M1 | **Size**: xs, sm, md, lg, xl | — | Button_2?, Button_3?, Button_4?, Button_5? | Icon_button |
| `Input_field` (11) | TextField / TextareaField / OtpField | M1 | — | default, hover, default_dark, hover_dark, filled, filled_dark, active, danger, disabled, #️⃣ digit, #️⃣ digit_lg | Input_label?, Input_hint?, Separator? | Digit_input, Input_label, Hint_label, Input_cell |
| `Input_field_special` (9) | FloatingTextField | M1 | — | default, hover, default_dark, hover_dark, filled, filled_dark, active, danger, disabled | Input_hint? | Input_cell_special, Hint_label |
| `List` (9) | ListItem | M1 | **Size**: md, lg, xl | default, hover, active | Left_icon?, Right_icon_1?, Secondary_text?, Primary_text?, Left?, Text_group_1?, Right?, Lead_item_md?, Select_left_icon⇄, Select_right_icon_1⇄, Description?, Lead_item_lg?, Lead_item_sm?, Tag_1?, Tag_2?, Text_group_2?, Trail_primary_text?, Trail_secondary_text?, Trail_description?, Right_icon_2?, Right_icon_3?, Select_right_icon_2⇄, Select_right_icon_3⇄, Icon_button?, Lead_action?, Description_icon?, Trail_description_icon?, Select_desc_icon⇄, Select_trail_desc_icon⇄, Button? | Tag, Checkbox, Icon_button, Button, Icon |
| `Radio_label` (4) | RadioField (+RadioGroup) | M1 | **Size**: sm, md<br>**Direction**: left, right | — | Description? | Radio |
| `Table_cell` (6) | TableCell | M1 | **Type**: default, header<br>**Size**: md, lg | default, loading | Left_icon?, Right_icon_1?, Secondary_text?, Primary_text?, Left?, Text_group_1?, Right?, Lead_item_md?, Select_left_icon⇄, Select_right_icon_1⇄, Description?, Lead_item_lg?, Lead_item_sm?, Tag_1?, Tag_2?, Text_group_2?, Trail_primary_text?, Trail_secondary_text?, Trail_description?, Right_icon_2?, Right_icon_3?, Select_right_icon_2⇄, Select_right_icon_3⇄, Icon_button?, Lead_action?, Description_icon?, Trail_description_icon?, Select_desc_icon⇄, Select_trail_desc_icon⇄, Dropdown?, Button_1?, Button_2? | Tag, Button, Checkbox, Icon_button, Dropdown, Icon |
| `Toggle_label` (4) | ToggleField | M1 | **Size**: sm, md<br>**Direction**: left, right | — | Description? | Toggle |
| `Alert` (5) | Alert | M2 | — | default, info, success, warning, danger | Icon?, Left?, Description?, Button_1?, Button_2?, Link?, Button_3?, Right?, CTAs? | Button, Feature_icon, Link, Icon_button, Button_success, Button_danger |
| `Info_note` (15) | InfoNote | M2 | **Size**: sm, md, lg | default, info, success, warning, danger | Icon? | —Icon |
| `Mobile_nav` (3) | MobileNav | M2 | **Type**: default, floating<br>**Size**: md, lg | — | — | Mobile_nav_item |
| `Mobile_nav_item` (28) | MobileNav.Item | M2 | **Type**: 🟢 active_primary, 🟢 active_primary_light, 🟢 active_primary_naked, ⚫️ active_neutral, 🟢 active, 🟢 active_naked, 🔴 inactive<br>**Size**: lg, xl | default, hover | Icon?, Top?, Text?, Image?, Select_left_icon⇄ | —Icon |
| `Modal_actions` (2) | Modal.Actions | M2 | **Type**: CTAs, CTA_group | — | Horizontal_CTAs?, Vertical_CTAs?, Description?, Left?, Right?, Button_1?, Link?, Button_2?, Button_3? | Button, Link |
| `Modal_header` (2) | Modal.Header | M2 | **Spacing**: compact, large | — | Header_icon?, Close_icon?, Heading_sm?, Description?, Heading_md?, Back_button?, Heading_lg?, Link?, Modal_dragger (mobile)?, Heading_icon? | Feature_icon, Link, Icon_button, Button, Modal_dragger, Icon |
| `Pagination` (6) | Pagination | M2 | **Page**: first, center, last, less_pages, mobile, load_more | — | Additional_info?, Results_count?, Goto_page? | Button, Icon_button, Dropdown, Input_field, Divider_vertical |
| `Sidebar_item` (56) | SidebarNav.Item | M2 | **Type**: 🟢 active_primary, 🟢 active_primary_light, 🟢 active_secondary, 🟢 active_tertiary, 🟢 active, ⚫️ active_neutral, 🔴 inactive<br>**Size**: sm, md, lg, xl | default, hover | Left_icon?, Right?, Secondary_text?, Primary_text?, Left?, Text?, Select_left_icon⇄, Select_right_icon⇄, Tag? | Tag, Icon |
| `Sidebar_nav` (4) | SidebarNav | M2 | **Size**: sm, md, lg, xl | — | — | Sidebar_item |
| `Switcher` (10) | Switcher | M2 | **Type**: default, secondary<br>**Size**: xs, sm, md, lg, xl | default | — | Switcher_item |
| `Switcher_item` (60) | Switcher.Item | M2 | **Type**: 🟢 active_primary, 🟢 active_primary_light, 🟢 active_secondary, 🟢 active, ⚫️ active_neutral, 🔴 inactive<br>**Size**: xs, sm, md, lg, xl | default, hover | Left_icon?, Right_icon?, Secondary_text?, Primary_text?, Left?, Text?, Right?, Image?, Select_left_icon⇄, Select_right_icon⇄ | —Icon |
| `Tab_nav` (5) | Tabs | M2 | **Type**: default<br>**Size**: xs, sm, md, lg, xl | default | — | Tab_nav_item |
| `Tab_nav_item` (15) | Tabs.Tab | M2 | **Type**: active_primary, inactive<br>**Size**: xs, sm, md, lg, xl | default, hover | Left_icon?, Right_icon?, Secondary_text?, Primary_text?, Left?, Text?, Right?, Image?, Select_left_icon⇄, Select_right_icon⇄ | —Icon |
| `Toast` (5) | Toast (+Toaster) | M2 | — | default, info, success, warning, danger | Secondary_text?, Left?, Right?, Description?, Button_1?, Button_2?, Icon_button?, Support_text? | Button, Feature_icon, Icon_button |
| `Tooltip` (8) | Tooltip | M2 | **Direction**: botom_left, top_left, top_right, bottom_center, top_center, left_center, right_center, botom_right | — | Icon?, Description?, Button_1?, Button_2?, CTAs?, Video? | Button, Feature_icon, Video |
| `Top_nav` (5) | TopNav | M2 | **Size**: xs, sm, md, lg, xl | default | — | Top_nav_item |
| `Top_nav_item` (80) | TopNav.Item | M2 | **Type**: 🟢 active_primary, 🟢 active_primary_light, 🟢 active_secondary, 🟢 active, 🟢 active_naked, ⚫️ active_neutral, 🔴 inactive, 🔴 inactive_outlined<br>**Size**: xs, sm, md, lg, xl | default, hover | Left_icon?, Right_icon?, Secondary_text?, Primary_text?, Left?, Text?, Right?, Image?, Select_left_icon⇄, Select_right_icon⇄ | —Icon |
| `Dashboard_info` (1) | DashboardInfo | M3 | — | — | — | Feature_icon, Icon |
| `Keyboard_autocorrection` (1) | Keyboard (interno) | M3 | — | — | — | — |
| `Keyboard_spacebar` (1) | Keyboard (interno) | M3 | — | — | second_key?, third_key? | Keyboard_key |
| `Network_group` (3) | NetworkGroup | M3 | **Size**: xxs, xs, icon | — | — | Network, Button |
| `Plan_feature` (2) | PlanFeature | M3 | — | available, not_available | Description?, Trail_text?, Tag?, Secondary_text? | Tag, Icon |
| `Profile_dropdown` (1) | ProfileDropdown | M3 | — | — | Secondary_text?, Right?, Left?, Image?, Icon_button? | avatar, Icon_button |
| `Token_pair` (5) | TokenPair | M3 | **Size**: xs, sm, md, lg, xl | — | Show_both? | Token |
| `Token_with_icon` (5) | TokenWithIcon | M3 | **Size**: xs, sm, md, lg, xl | — | Show_icon? | Token, Icon |
| `Token_with_network` (5) | TokenWithNetwork | M3 | **Size**: xs, sm, md, lg, xl | — | Show_network? | Token, Network |
| `Video` (2) | Video | M3 | **Size**: sm, md | — | — | Icon_button |
| `Wallet_group` (3) | WalletGroup | M3 | **Size**: xxs, xs, icon | — | — | Wallet |

### Organisms

| Figma | React | Blocco | Varianti | Stati | Proprietà (`?` bool, `⇄` swap) | Dipende da |
|---|---|---|---|---|---|---|
| `Datepicker` (3) | DatePicker | O1 | **Type**: Range, Single, Single_sm | — | Shortcuts?, Date_field? | Button, Icon_button, Divider_horizontal, Input_field, Sidebar_nav |
| `Modal` (2) | Modal | O1 | **Size**: compact, large | — | Modal_actions?, Scroller? | Modal_header, Scroller, Modal_actions |
| `Price_card` (2) | PriceCard | O1 | **Type**: 1, 2 | — | Action_description?, Header_icon?, Horizontal_CTAs?, Vertical_CTAs?, Emoji_icon?, Feature_icon?, Recommended? | Plan_feature, Button, Feature_icon, Tag |
| `Sidebar` (2) | Sidebar | O1 | — | expanded, collapsed | CTAs?, Show_profile? | Sidebar_nav, List, Switcher, Button, Icon_button, avatar |
| `Table` (1) | Table | O1 | — | — | Pagination?, Scroller? | Table_cell, Scroller, Pagination |
| `Browser_window` (1) | BrowserWindow | O2 | — | — | — | Icon_button_group, Dropdown, Input_field |
| `Chart` (1) | Chart | O2 | — | — | — | Feature_icon, Top_nav, Icon |
| `File_cover` (2) | FileCover | O2 | **Type**: 1, 2 | — | Show_project_status? | Project_status, Avatar_group, Logomark |
| `Keyboard` (5) | Keyboard | O2 | **Type**: upper_case, lower_case, numbers, numeric, emoji | — | Home_indicator? | Keyboard_key, Keyboard_autocorrection, Keyboard_spacebar |
| `Mobile_browser_window` (1) | MobileBrowserWindow | O2 | — | — | URL? | Icon_button, Input_field |
| `Mobile_device` (2) | MobileDevice | O2 | **Style**: Black, White | — | Bottom_bar?, Status_bar? | Mobile_browser_window, Status_bar |
| `Wallet_selection` (2) | WalletSelection | O2 | — | default, hover | — | List |

### Templates

| Figma | React | Viewport |
|---|---|---|
| Example 1 — Portfolio | PortfolioTemplate | desktop |
| Example 2 — Settings | SettingsTemplate | desktop |
| Example 3 — Portfolio | PortfolioDetailTemplate | desktop |
| Example 4 — Pricing | PricingTemplate | desktop |
| Example 5 — Landing | LandingTemplate | desktop |
| Mobile / Example ×7 | Mobile*Template (7 schermate) | mobile |

### Icone

175 icone 24×24 (pagina *Icons*), generate come componenti React da vettori Figma ed esposte tramite `<Icon name="…">`.

### Esclusi (helper di documentazione interni al file Figma)

`Showcase`, `Doc_section_heading`, `Overview_sheet`, `Component_example`, `Tip`, `Color_swatch`, `Sub_section`, `Section`, `image`, `Artboard`, `Showcase_Logomark`, `Showcase_Logo`, `Web_showcase_frame`

## 3. Token

| Collezione | Modi (→ asse di tema) | Variabili | Gruppi |
|---|---|---|---|
| Primitives | Atomize · Project — Y · Project — X | 144 | Color/Brand (20), (root) (3), Color/Info (16), Color/Success (16), Color/Warning (16), Color/Danger (16), Color/Gray (11), Color/Dark (16), Color/White (15), Color/Black (15) |
| Radius | Regular · Round · Pointed · Flat | 38 | Radius (23), Radius/component (11), Radius/big_component (4) |
| Artboards | Desktop · Tablet · Mobile | 1 | Width (1) |
| Spacing + Sizing | Default | 29 | Space (29) |
| Font | Atomize · Project — X · Project — Y | 18 | (root) (4), Font/display_weight (4), Font/body_weight (4), Font/letter_spacing (6) |
| Typography | Typeface_1 · Typeface_2 · Typeface_1_mobile · Typeface_2_mobile | 48 | Typeface/family (2), Typeface/size (16), Typeface/line_height (17), Typeface/letter_spacing (5), Typeface/weight/display (4), Typeface/weight/body (4) |
| Theme | Light · Dark · Bright_Light · Glass | 188 | Surface (46), Surface/Special (17), Text (34), Outline (43), (root) (1), Inverse_white (15), Inverse_black (15), Overlay (4), Elevation (3), Keyboard (10) |
| Color Type | Primary · Tertiary · Secondary · Quaternary | 60 | Brand/Atomize (20), Brand/Project — X (20), Brand/Project — Y (20) |

### Spacing e sizing

`zero` 0 · `xxs` 2 · `xs` 4 · `sm` 6 · `md` 8 · `lg` 10 · `xl` 12 · `2xl` 14 · `3xl` 16 · `4xl` 18 · `5xl` 20 · `6xl` 22 · `7xl` 24 · `8xl` 26 · `9xl` 28 · `10xl` 32 · `11xl` 36 · `12xl` 40 · `13xl` 44 · `14xl` 48 · `15xl` 52 · `16xl` 56 · `17xl` 60 · `18xl` 64 · `19xl` 72 · `20xl` 80 · `21xl` 88 · `22xl` 104 · `23xl` 120

### Radius

Modi: Regular / Round / Pointed / Flat

| Token | Regular | Round | Pointed | Flat |
|---|---|---|---|---|
| `radius_0` | 0 | 0 | 0 | 0 |
| `radius_xxs` | 2 | 2 | 2 | 2 |
| `radius_xs` | 4 | 4 | 4 | 4 |
| `radius_sm` | 6 | 6 | 6 | 6 |
| `radius_md` | 8 | 8 | 8 | 8 |
| `radius_lg` | 10 | 10 | 10 | 10 |
| `radius_xl` | 12 | 12 | 12 | 12 |
| `radius_2xl` | 14 | 14 | 14 | 14 |
| `radius_3xl` | 16 | 16 | 16 | 16 |
| `radius_4xl` | 18 | 18 | 18 | 18 |
| `radius_5xl` | 20 | 20 | 20 | 20 |
| `radius_6xl` | 22 | 22 | 22 | 22 |
| `radius_7xl` | 24 | 24 | 24 | 24 |
| `radius_8xl` | 28 | 28 | 28 | 28 |
| `radius_9xl` | 32 | 32 | 32 | 32 |
| `radius_10xl` | 40 | 40 | 40 | 40 |
| `radius_11xl` | 44 | 44 | 44 | 44 |
| `radius_12xl` | 48 | 48 | 48 | 48 |
| `radius_13xl` | 52 | 52 | 52 | 52 |
| `radius_14xl` | 56 | 56 | 56 | 56 |
| `radius_15xl` | 64 | 64 | 64 | 64 |
| `radius_16xl` | 72 | 72 | 72 | 72 |
| `radius_round` | 1000 | 1000 | 1000 | 1000 |
| `component/radius_xxs` | 4 | 1000 | 2 | 3 |
| `component/radius_xs` | 6 | 1000 | 3 | 4 |
| `component/radius_sm` | 8 | 1000 | 3 | 6 |
| `component/radius_md` | 10 | 1000 | 3 | 8 |
| `component/radius_lg` | 12 | 1000 | 3 | 10 |
| `component/radius_xl` | 14 | 1000 | 3 | 12 |
| `component/radius_2xl` | 16 | 1000 | 3 | 14 |
| `component/radius_3xl` | 18 | 1000 | 3 | 16 |
| `component/radius_4xl` | 20 | 1000 | 3 | 18 |
| `component/radius_5xl` | 24 | 1000 | 3 | 20 |
| `component/radius_6xl` | 28 | 1000 | 3 | 22 |
| `big_component/radius_xs` | 16 | 16 | 2 | 10 |
| `big_component/radius_sm` | 20 | 20 | 3 | 12 |
| `big_component/radius_md` | 24 | 24 | 5 | 16 |
| `big_component/radius_lg` | 28 | 28 | 7 | 18 |

### Breakpoint (artboard)

Desktop: 1728px · Tablet: 1024px · Mobile: 402px

### Tipografia

Modi: Typeface_1 / Typeface_2 / Typeface_1_mobile / Typeface_2_mobile

| Scala | size desktop | line-height desktop | size mobile | line-height mobile |
|---|---|---|---|---|
| display_3 | 104 | 112 | 44 | 48 |
| display_2 | 88 | 96 | 44 | 48 |
| display_1 | 76 | 80 | 44 | 48 |
| heading_6 | 62 | 68 | 40 | 44 |
| heading_5 | 50 | 56 | 36 | 44 |
| heading_4 | 42 | 48 | 30 | 40 |
| heading_2 | 25 | 36 | 22 | 28 |
| heading_3 | 32 | 40 | 26 | 32 |
| heading_1 | 22 | 28 | 20 | 28 |
| title_2 | 18 | 24 | 17 | 24 |
| title_1 | 15 | 24 | 17 | 24 |
| body_2 | 15 | 24 | 17 | 24 |
| body_1 | 13 | 24 | 15 | 20 |
| caption_2 | 12 | 16 | 14 | 20 |
| caption_1 | 10 | 16 | 12 | 16 |
| overline | 11 | 12 | 12 | 16 |

Famiglie per brand:

| Ruolo | Atomize | Project — X | Project — Y |
|---|---|---|---|
| display_font_1 | Radio Canada Big | Season Mix TRIAL | ABC Diatype Rounded Unlicensed Trial |
| body_font_1 | Open Sauce Two | Open Sauce Two | ABC Diatype Rounded Unlicensed Trial |
| display_font_2 | Lastik | Open Sauce Two | Radio Canada Big |
| body_ font_ 2 | JetBrains Mono | JetBrains Mono | JetBrains Mono |

Stili di testo (69): Display 3, Display 2, Display 1, Heading 6, Heading 5, Heading 4, Heading 3, Heading 2, Heading 1, Title 2, Title 1, Body 2, Body 1, Para, Caption 2, Caption 1, Overline × normal / medium / semibold / bold.

### Elevation, focus ed effetti

`Blur/8`, `Blur/16`, `Blur/24`, `Blur/48`, `Blur/96`, `Blur/40 Bot 16 Top`, `Blur/40 Top 16 Bot`, `Elevation/e6`, `Elevation/e5`, `Elevation/e4`, `Elevation/e3`, `Elevation/e2`, `Elevation/e1`, `Special_sm`, `Component_effect/primary_default`, `Component_effect/secondary_default`, `Component_effect/primary_hover`, `Component_effect/secondary_hover`, `Component_effect/primary_drag`, `Focus/primary`, `Focus/info`, `Focus/success`, `Focus/warning`, `Focus/danger`, `Focus/gray`, `Special`, `Small_dark_shadow`, `Liquid_glass`, `Liquid_glass`

### Gradienti e fill

`Fill_special_sheet`, `Outline_special`, `Outline/Sheet_special`, `Outline/primary`, `Outline/secondary`, `Modal_bg_alpha_light`, `Modal_bg_alpha_dark`, `Modal_bg_alpha_dark`, `Keyboard_background`

### Colori

Primitive: **Color/Brand** (20), **(root)** (3), **Color/Info** (16), **Color/Success** (16), **Color/Warning** (16), **Color/Danger** (16), **Color/Gray** (11), **Color/Dark** (16), **Color/White** (15), **Color/Black** (15)

Semantici (collezione Theme): **Surface** (46), **Surface/Special** (17), **Text** (34), **Outline** (43), **(root)** (1), **Inverse_white** (15), **Inverse_black** (15), **Overlay** (4), **Elevation** (3), **Keyboard** (10)

## 4. Temi (assi indipendenti)

| Asse | Attributo | Valori | Origine Figma |
|---|---|---|---|
| Tema | `data-az-theme` | Light, Dark, Bright_Light, Glass | collezione Theme |
| Brand | `data-az-brand` | Atomize, Project — Y, Project — X | collezioni Primitives + Font |
| Accento | `data-az-accent` | Primary, Tertiary, Secondary, Quaternary | collezione Color Type |
| Radius | `data-az-radius` | Regular, Round, Pointed, Flat | collezione Radius |
| Typeface | `data-az-typeface` | 1, 2 (varianti mobile via media query) | collezione Typography |

## 5. Ordine di sviluppo

A1. Atoms · azioni e display (Icon, Button, IconButton, Link, FeatureIcon, Logo, Divider, Status, Indicator, Avatar, Tag, Chip)
A2. Atoms · form (Checkbox, Radio, Toggle, InputLabel, HintLabel, Input, FloatingInput, DigitInput, Scroller, ProjectStatus)
A3. Atoms · mobile e web3 (KeyboardKey, Token, Network, Wallet, PaymentMethod, QRCode, Pepemoji, StatusBar…)
M1. Molecules · gruppi e campi (AvatarGroup, ButtonGroup, *Field, TextField, Select, ListItem, Menu, TableCell)
M2. Molecules · feedback e navigazione (Tooltip, Alert, Toast, InfoNote, Switcher, Tabs, TopNav, SidebarNav, MobileNav, Pagination, Modal.Header/Actions)
M3. Molecules · media, pricing, web3 (Video, PlanFeature, Token*, NetworkGroup, WalletGroup, ProfileDropdown, DashboardInfo)
O1. Organisms · core (Modal, Sidebar, Table, DatePicker, PriceCard)
O2. Organisms · extra (WalletSelection, Chart, Keyboard, MobileDevice, BrowserWindow, FileCover)
T1. Templates · 5 schermate desktop + 7 mobile

## 6. Da chiarire

Regola: dove Figma non dice nulla non invento. Ogni voce indica cosa manca e la scelta provvisoria che applico per non bloccarmi; la scelta è isolata e si cambia in un punto solo.

| #   | Tema                                         | Cosa manca o non torna in Figma                                                                                                                                                                                                                                                                                                                                                                                 | Scelta provvisoria                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| --- | -------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | Stato `loading`                              | Nessun componente azione (Button, IconButton…) ha una variante loading; esiste solo l'icona `Loader` e `Table_cell` State=loading.                                                                                                                                                                                                                                                                              | Nessuna prop `loading` sui bottoni finché non c'è il design.                                                                                                                                                                                                                                                                                                                                                                                                                          |
| 2   | Stato `active/pressed`                       | I bottoni hanno solo default, hover, focus, disabled.                                                                                                                                                                                                                                                                                                                                                           | `:active` riusa lo stile hover.                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| 3   | Stato `error`                                | Solo i campi input hanno `danger`; Checkbox, Radio, Toggle, Select non hanno variante di errore.                                                                                                                                                                                                                                                                                                                | Errore esposto solo dove Figma lo disegna.                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| 4   | Varianti `*_dark` degli input                | `default_dark`, `hover_dark`, `filled_dark` non hanno una spiegazione nel file.                                                                                                                                                                                                                                                                                                                                 | Trattate come `surface="dark"` (campo su superficie scura).                                                                                                                                                                                                                                                                                                                                                                                                                           |
| 5   | Breakpoint                                   | Esistono solo le larghezze artboard 1728 / 1024 / 402, non soglie responsive.                                                                                                                                                                                                                                                                                                                                   | Soglie CSS: mobile < 768, tablet 768–1279, desktop ≥ 1280. Viewport dell'explorer = larghezze artboard.                                                                                                                                                                                                                                                                                                                                                                               |
| 6   | Tipografia mobile                            | I modi `*_mobile` non dichiarano a quale larghezza scattano.                                                                                                                                                                                                                                                                                                                                                    | Scattano sotto 768px.                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| 7   | Font con licenza                             | Brand Project X/Y usano font trial (`Season Mix TRIAL`, `ABC Diatype Rounded Unlicensed Trial`); `Lastik` è commerciale.                                                                                                                                                                                                                                                                                        | Non vengono distribuiti: famiglia dichiarata nel token con fallback di sistema. Atomize usa Radio Canada Big, Open Sauce Two, JetBrains Mono (licenza aperta).                                                                                                                                                                                                                                                                                                                        |
| 8   | Tema Glass                                   | Lo stile `Liquid_glass` usa l'effetto GLASS di Figma, non riproducibile 1:1 in CSS.                                                                                                                                                                                                                                                                                                                             | Approssimato con `backdrop-filter`.                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| 9   | Stili duplicati                              | `Heading 1/semibold` esiste due volte (display 600 e body 700); `Modal_bg_alpha_dark` e `Liquid_glass` sono doppi.                                                                                                                                                                                                                                                                                              | Vale la versione coerente con il resto della scala (body 700; gradiente; effetto con blur).                                                                                                                                                                                                                                                                                                                                                                                           |
| 10  | Refusi nei nomi                              | `botom_left`, `body_ font_ 2`, `Attachement`, `Select wallet`.                                                                                                                                                                                                                                                                                                                                                  | Normalizzati nel codice (`bottom-left`…), nome Figma originale tenuto nei metadati.                                                                                                                                                                                                                                                                                                                                                                                                   |
| 11  | Assi tecnici                                 | `Dropdown` Auto_layout=TRUE/FALSE e le prop di visibilità annidate (`Left`, `Text`, `Right`) sono artefatti di Figma.                                                                                                                                                                                                                                                                                           | Non diventano prop: in React conta la presenza del contenuto.                                                                                                                                                                                                                                                                                                                                                                                                                         |
| 12  | Chip `drag`                                  | Lo stato esiste ma non c'è un flusso di drag and drop.                                                                                                                                                                                                                                                                                                                                                          | Esposto come stato visivo (`data-dragging`), senza logica di riordino.                                                                                                                                                                                                                                                                                                                                                                                                                |
| 13  | Comportamenti overlay                        | Tooltip, Select, DatePicker, Modal, Toast non hanno specifiche di apertura, chiusura, posizionamento, durata.                                                                                                                                                                                                                                                                                                   | Comportamento standard WAI-ARIA tramite primitive Radix; tempi e posizioni da confermare sul sito di riferimento.                                                                                                                                                                                                                                                                                                                                                                     |
| 14  | Contrasto                                    | Diversi token `base_em` / `low_em` su testo non raggiungono AA per costruzione.                                                                                                                                                                                                                                                                                                                                 | Rispetto i token; le violazioni di contrasto vengono elencate nel report a11y invece che corrette a mano.                                                                                                                                                                                                                                                                                                                                                                             |
| 15  | Moduli web3, Pepemoji, tastiera mobile       | Fanno parte del kit ma sono verticali.                                                                                                                                                                                                                                                                                                                                                                          | Inclusi, in coda (blocchi A3, M3, O2).                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| 16  | Logo                                         | `Logomark`, `Logo`, `Logotype` sono il marchio Atomize.                                                                                                                                                                                                                                                                                                                                                         | Inclusi come componenti con variante `placeholder`; da sostituire col marchio di progetto.                                                                                                                                                                                                                                                                                                                                                                                            |
| 17  | Icone doppie                                 | 51 icone esistono due volte con lo stesso nome (coppia linea + piena) senza distinzione nel nome.                                                                                                                                                                                                                                                                                                               | La versione che copre meno area (misurata rasterizzando il tracciato) è la linea e tiene il nome base, l'altra diventa `…Filled`. Verificato a occhio nella galleria. Due eccezioni per id: una delle due `Arrow_up_down` è una coppia di chevron → `ChevronUpDown`; `Light_theme_line`/`Light_theme` → `LightTheme`/`LightThemeFilled`. 4 icone sono multicolore (`Add`, `VerificationTick`, `Figma`, `Google`) e mantengono i propri colori (token dove Figma li lega a variabili). |
| 18  | Contrasto del testo nei Button               | Misurato nel browser sui colori calcolati (soglia WCAG AA 4.5:1). Sotto soglia con i colori di Figma: label `primary` 4.35:1 (bianco su Brand/500) in tutti i temi; label `primary` success 3.51:1 e danger 3.91:1; testo secondario 2.9–3.7:1 nei temi chiari per quasi tutte le varianti; label success/danger di `primary-light` e `secondary` 3.96–4.3:1 nei temi chiari. Il tema dark passa quasi ovunque. | Implementato fedele a Figma: non ho cambiato alcun colore. Il pannello Accessibility dell'explorer mostra il rapporto misurato per ogni testo. Decidere se scurire Brand/500 (o i toni) nei token o accettare lo scarto.                                                                                                                                                                                                                                                              |
| 19  | Dimensione dei Logo                          | Figma disegna `Logo`, `Logomark`, `Logotype` solo a 192px e non definisce una scala di misure.                                                                                                                                                                                                                                                                                                                  | Prop `size` libera (numero = px); senza `size` valgono i 192px di Figma. Decidere se serve una scala (es. sm/md/lg).                                                                                                                                                                                                                                                                                                                                                                  |
| 20  | IconButton: toni success/danger              | `Icon_button` in Figma non ha le versioni danger/success che ha `Button`.                                                                                                                                                                                                                                                                                                                                       | `IconButton` non espone `tone`. Aggiungerlo se serve (i colori esistono già nel Button).                                                                                                                                                                                                                                                                                                                                                                                              |
| 21  | Tag e Chip: rimozione                        | Figma non disegna un pulsante di chiusura, solo lo swap generico dell'icona a destra; nessuno stato per il pulsante.                                                                                                                                                                                                                                                                                            | `Chip` ha `onRemove` opzionale (`IconCross`, area 24px, focus ring del chip). `Tag` non ce l'ha. Dopo la rimozione il focus resta a carico di chi gestisce la lista.                                                                                                                                                                                                                                                                                                                  |
| 22  | Tag: hover senza interazione                 | `Tag` ha lo stato hover ma nessun click o focus.                                                                                                                                                                                                                                                                                                                                                                | L'hover vale sullo `<span>` statico; niente `:active` né focus. `disabled` è solo visivo. Se i tag devono essere cliccabili va disegnato il focus.                                                                                                                                                                                                                                                                                                                                    |
| 23  | Tag e Chip: avatar                           | Con avatar esistono solo sm/md (Tag) e non è disegnata la combinazione avatar + icona/immagine a sinistra; Figma ricolora l'avatar testuale per tipo.                                                                                                                                                                                                                                                           | Tag: avatar vietato dal tipo a xs e insieme a `leftIcon`/`imageSrc`. Chip: vince l'avatar. La ricolorazione non è applicata (l'avatar è uno slot opaco); solo l'opacità 16% in disabled.                                                                                                                                                                                                                                                                                              |
| 24  | Default di variante e misura                 | Figma non indica quale variante o misura sia quella di default per Tag, Chip, Avatar, FeatureIcon, Link, Status, Indicator.                                                                                                                                                                                                                                                                                     | `md` ovunque, `primary` dove c'è una variante (come Button); `Status` senza outline; `Indicator` `inactive`.                                                                                                                                                                                                                                                                                                                                                                          |
| 25  | Avatar: comportamenti                        | Nessuna regola per immagine non caricata, caricamento, testo lungo; l'icona d'angolo non è disegnata a xxs; il tick cambia colore per tipo tramite override.                                                                                                                                                                                                                                                    | Fallback immagine → iniziali → icona, mostrato subito; testo su una riga tagliato dal cerchio; niente icona d'angolo a xxs; il contenuto degli slot mantiene i propri colori.                                                                                                                                                                                                                                                                                                         |
| 26  | Status: misura                               | Esiste solo a 4px; Avatar ridimensiona l'istanza a 6/8px.                                                                                                                                                                                                                                                                                                                                                       | `Status` legge `--az-status-size` (default 4px); `Avatar` la imposta sullo slot.                                                                                                                                                                                                                                                                                                                                                                                                      |
| 27  | Link: focus, disabled, a capo                | Figma non disegna focus; `disabled` esiste ma un'ancora non può essere disabilitata; solo testo su una riga.                                                                                                                                                                                                                                                                                                    | Focus ring `Focus/primary` o `Focus/gray` con raggio `component/xs`; disabled toglie `href`, mette `aria-disabled` e non è focusabile; una riga con ellissi; area di tocco portata a 24px.                                                                                                                                                                                                                                                                                            |
| 28  | Divider                                      | Lunghezza fissa a 176 nel master; `Outline/base_em` è nero al 3%, quasi invisibile su bianco.                                                                                                                                                                                                                                                                                                                   | Orizzontale largo quanto il contenitore, verticale alto quanto la riga; colore implementato com'è. `decorative` toglie la semantica di separatore.                                                                                                                                                                                                                                                                                                                                    |
| 29  | Indicator                                    | Non è spiegato quando usare `active` e quando `active_2`; nessuna transizione; nessuna semantica.                                                                                                                                                                                                                                                                                                               | Esposti entrambi come disegnati (`active`, `active-2`); nessuna animazione; con `label` diventa `role="img"` con `aria-current`.                                                                                                                                                                                                                                                                                                                                                      |
| 30  | FeatureIcon                                  | `primary_flat` usa superfici diverse dal `primary-flat` del Button; nessun nome accessibile previsto.                                                                                                                                                                                                                                                                                                           | Seguito il set `Feature_icon`; è decorativo finché l'icona non riceve una `label`.                                                                                                                                                                                                                                                                                                                                                                                                    |
| 31  | Scroller                                     | Nessuno stato hover/trascinamento del cursore né regola di comparsa; cursore `Inverse_white/alpha_6` quasi invisibile (probabile mancato 1.4.11); lunghezza min 16 / max 64.                                                                                                                                                                                                                                    | Radix ScrollArea, comparsa `hover`; colore implementato com'è; lunghezza proporzionale al contenuto (minimo 18px fisso in Radix, massimo non applicato); `orientation="both"` aggiunto; area di puntamento 24px; focus ring `Focus/gray` sul viewport.                                                                                                                                                                                                                                |
| 32  | ProjectStatus                                | Una sola misura (72px); solo etichette brevi in inglese; il nodo ha anche un effetto NOISE.                                                                                                                                                                                                                                                                                                                     | Nessuna prop `size`; una riga con ellissi; etichette Figma come default, sostituibili con `children`; usato lo stile `Special_sm` senza rumore.                                                                                                                                                                                                                                                                                                                                       |
| 33  | Button: hover di `primary_light`             | Figma applica `Component_effect/secondary_hover` in hover anche a `primary_light`, che a riposo non ha ombra.                                                                                                                                                                                                                                                                                                   | Implementato come disegnato.                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| 34  | Checkbox, Radio, Toggle: stati non disegnati | Mancano: non selezionato + disabled (Checkbox, Radio), focus sugli stati non selezionati, hover sugli stati selezionati, qualsiasi hover/pressed del Toggle, animazioni.                                                                                                                                                                                                                                        | Disabled non selezionato: fill disabled senza segno; stesso anello `Focus/primary` in ogni stato; nessun hover dove non è disegnato; transizioni 150ms (come Button) spente con `prefers-reduced-motion`.                                                                                                                                                                                                                                                                             |
| 35  | Checkbox, Radio, Toggle: struttura           | Figma non dice nulla su semantica, gruppi e area di tocco; Radio non ha la misura `lg` che ha Checkbox; lo smoothing 0.72 degli angoli non esiste in CSS.                                                                                                                                                                                                                                                       | Input nativi (`ref` e props vanno all'`<input>`, `className` al contenitore); `Toggle` è `role="switch"`; `RadioGroup` raggruppa soltanto, senza layout; area di tocco = frame Figma con minimo 24px; `mobile` è una misura del Toggle scelta a mano.                                                                                                                                                                                                                                 |
| 36  | PaymentMethod                                | Solo quattro metodi, una misura (32px); nessun nome accessibile previsto.                                                                                                                                                                                                                                                                                                                                       | Nome accessibile = nome del marchio, sostituibile con `label` (vuoto = decorativo). Il riquadro è CSS a tema, i marchi sono artwork generato con i colori di Figma.                                                                                                                                                                                                                                                                                                                   |
| 37  | QRCode                                       | Figma disegna solo due campioni statici (`square` 29 moduli, `round` 25 moduli) a 128px, senza sfondo e in `Text/high_em`: nei temi scuri il codice è chiaro su scuro. Margine 8px, meno dei 4 moduli dello standard.                                                                                                                                                                                           | `value` viene codificato davvero (encoder headless `uqr`); geometria `round` misurata sul campione; margine 1/14 come in Figma; correzione d'errore `M` di default; `label` obbligatoria. Verificato con lo scanner del browser su chiaro e su scuro. Decidere se serve una superficie chiara fissa.                                                                                                                                                                                  |
| 38  | Pepemoji                                     | 32 immagini raster di risoluzione diversa (93–512px), nessuna descrizione testuale.                                                                                                                                                                                                                                                                                                                             | WebP fino a 168px (3×), un modulo per immagine caricato al primo uso (`preloadPepemoji()` per anticipare); decorativo senza `label`. I nomi sono quelli di Figma, `fuck-off` incluso.                                                                                                                                                                                                                                                                                                 |
| 39  | Licenza degli asset del kit                  | Loghi Atomize, marchi web3 e di pagamento, Pepemoji sono asset del kit (e marchi di terzi) ora dentro il pacchetto.                                                                                                                                                                                                                                                                                             | Repo privato e pacchetto ad accesso ristretto. Prima di rendere pubblico il repo o il pacchetto va verificata la licenza di Atomize PRO per la ridistribuzione degli asset.                                                                                                                                                                                                                                                                                                           |
