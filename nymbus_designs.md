@font-face {
    font-family: dmSans;
    src: url(/_next/static/media/11694b1ae369ee23-s.p.woff2) format("woff2");
    font-display: swap;
    font-weight: 100 1000
}

@font-face {
    font-family: dmSans Fallback;
    src: local("Arial");
    ascent-override:93.39%;descent-override:29.18%;line-gap-override:0.00%;size-adjust:106.22%}

.__className_6ad26d {
    font-family: dmSans,dmSans Fallback
}

.__variable_6ad26d {
    --font-dm-sans: "dmSans","dmSans Fallback"
}

@font-face {
    font-family: inter;
    src: url(/_next/static/media/daf8e40a2e883512-s.p.woff2) format("woff2");
    font-display: swap;
    font-weight: 100 900
}

@font-face {
    font-family: inter Fallback;
    src: local("Arial");
    ascent-override:89.79%;descent-override:22.36%;line-gap-override:0.00%;size-adjust:107.89%}

.__className_151026 {
    font-family: inter,inter Fallback
}

.__variable_151026 {
    --font-inter: "inter","inter Fallback"
}

@font-face {
    font-family: geistMono;
    src: url(/_next/static/media/edd7f9209fa73e41-s.p.woff2) format("woff2");
    font-display: swap;
    font-weight: 100 900
}

@font-face {
    font-family: geistMono Fallback;
    src: local("Arial");
    ascent-override:69.97%;descent-override:16.73%;line-gap-override:7.61%;size-adjust:131.49%}

.__className_fe52e5 {
    font-family: geistMono,geistMono Fallback
}

.__variable_fe52e5 {
    --font-geist-mono: "geistMono","geistMono Fallback"
}

[data-docs-route] {
    --ui-primary: #2569EC;
    --ui-black: #000714;
    --ui-white: #FFFFFF;
    --ui-trans: rgba(255,255,255,0);
    --ui-succ: #08874A;
    --ui-warn: #B45209;
    --ui-err: #BF002E;
    --ui-succ-120: #28A76A;
    --ui-succ-200: #DAECE3;
    --ui-warn-120: #E08533;
    --ui-warn-200: #FCF0E6;
    --ui-err-120: #FF2B44;
    --ui-err-200: #FFF1F0;
    --ui-primary-080: #1E54BD;
    --ui-primary-120: #6696F2;
    --ui-primary-160: #A8C3F7;
    --ui-primary-180: #D3E1FB;
    --ui-primary-200: #F4F7FE;
    --ui-grey-00: #1B2028;
    --ui-grey-01: #37393D;
    --ui-grey-02: #5C6066;
    --ui-grey-03: #74777A;
    --ui-grey-04: #8F9295;
    --ui-grey-05: #A0A3A6;
    --ui-grey-06: #C7C9CB;
    --ui-grey-07: #DCDEE0;
    --ui-grey-08: #F0F0F2;
    --ui-grey-09: #F9F9F9;
    --surface-primary: var(--ui-white);
    --surface-secondary: var(--ui-grey-09);
    --surface-tertiary: var(--ui-grey-08);
    --surface-inverse: var(--ui-grey-00);
    --interactive-primary: var(--ui-primary);
    --interactive-hover: var(--ui-primary-080,#1E54BD);
    --interactive-active: var(--ui-primary-060,#163F8E);
    --interactive-disabled: var(--ui-grey-06);
    --text-primary: var(--ui-black);
    --text-secondary: var(--ui-grey-02);
    --text-tertiary: var(--ui-grey-04);
    --text-inverse: var(--ui-white);
    --text-link: var(--ui-primary);
    --feedback-success: #08874A;
    --feedback-warning: #B45209;
    --feedback-error: #BF002E;
    --border-default: var(--ui-grey-07);
    --border-strong: var(--ui-grey-04);
    --border-focus: var(--ui-primary);
    --docs-sidebar-width: 280px;
    --docs-header-height: 104px;
    --docs-content-max-width: 1200px;
    --background: #FFFFFF;
    --foreground: #000714;
    --card: #FFFFFF;
    --card-foreground: #000714;
    --popover: #FFFFFF;
    --popover-foreground: #000714;
    --primary: #2569EC;
    --primary-foreground: #FFFFFF;
    --primary-hover: #1E54BD;
    --primary-subtle: #F4F7FE;
    --secondary: #F0F0F2;
    --secondary-foreground: #000714;
    --muted: #F0F0F2;
    --muted-foreground: #5C6066;
    --accent: #F0F0F2;
    --accent-foreground: #000714;
    --destructive: #BF002E;
    --destructive-foreground: #FFFFFF;
    --destructive-subtle: #FFF1F0;
    --success: #08874A;
    --success-foreground: #FFFFFF;
    --success-subtle: #DAECE3;
    --warning: #B45209;
    --warning-foreground: #FFFFFF;
    --warning-subtle: #FCF0E6;
    --info: #2569EC;
    --info-foreground: #FFFFFF;
    --border: #DCDEE0;
    --border-strong: #8F9295;
    --border-subtle: #F0F0F2;
    --input: #F9F9F9;
    --input-border: #8F9295;
    --ring: #2569EC;
    --radius: 0.625rem;
    --shadow-tile: 0 0 0 1px rgba(0,0,0,0.08),0 2px 8px -2px rgba(0,0,0,0.06),0 6px 12px -2px rgba(0,0,0,0.06);
    --dashboard-background: #F9F9F9;
    --font-sans: var(--font-dm-sans),var(--font-inter),system-ui,sans-serif;
    --font-mono: var(--font-geist-mono),monospace
}

.dark [data-docs-route],[data-docs-route].dark {
    --surface-primary: var(--ui-grey-00);
    --surface-secondary: #111827;
    --surface-tertiary: #1f2937;
    --surface-inverse: var(--ui-white);
    --text-primary: var(--ui-white);
    --text-secondary: var(--ui-grey-06);
    --text-tertiary: var(--ui-grey-05);
    --text-inverse: var(--ui-black);
    --border-default: var(--ui-grey-02);
    --border-strong: var(--ui-grey-04);
    --background: #1B2028;
    --foreground: #FFFFFF;
    --card: #1B2028;
    --card-foreground: #FFFFFF;
    --popover: #1B2028;
    --popover-foreground: #FFFFFF;
    --muted: #1f2937;
    --muted-foreground: #C7C9CB;
    --accent: #1f2937;
    --accent-foreground: #FFFFFF;
    --border: #5C6066;
    --input: #1f2937;
    --input-border: #5C6066
}

[data-docs-route] {
    font-family: var(--font-sans);
    background-color: var(--surface-primary);
    color: var(--text-primary);
    font-size: 16px;
    line-height: 1.625
}

[data-docs-route] *,[data-docs-route] :after,[data-docs-route] :before {
    transition-property: color,background-color,border-color;
    transition-duration: .3s;
    transition-timing-function: ease
}

[data-docs-route] .navigation-sidebar {
    position: fixed;
    top: var(--docs-header-height,104px);
    left: 0;
    bottom: 0;
    overflow-y: auto;
    border-right: 1px solid var(--border-default);
    background-color: var(--surface-primary);
    z-index: 40
}

[data-docs-route] .navigation-sidebar__content {
    padding: 16px 0
}

[data-docs-route] .navigation-section {
    margin-bottom: 4px
}

[data-docs-route] .navigation-section__header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    width: 100%;
    padding: 8px 16px;
    border: none;
    background: none;
    cursor: pointer;
    font-family: var(--font-sans);
    font-size: 12px;
    font-weight: 600;
    letter-spacing: .025em;
    text-transform: uppercase;
    color: var(--text-secondary);
    transition: color .15s ease
}

[data-docs-route] .navigation-section__header:hover {
    color: var(--text-primary)
}

[data-docs-route] .navigation-section__header:focus-visible {
    outline: 2px solid var(--border-focus);
    outline-offset: -2px;
    border-radius: 4px
}

[data-docs-route] .navigation-section__title {
    flex: 1;
    text-align: left
}

[data-docs-route] .navigation-section__chevron {
    transition: transform .2s ease;
    color: var(--text-tertiary)
}

[data-docs-route] .navigation-section__chevron--expanded {
    transform: rotate(180deg)
}

[data-docs-route] .navigation-section__items {
    list-style: none;
    margin: 0;
    padding: 0 0 8px
}

[data-docs-route] .navigation-item {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 8px 16px 8px 24px;
    font-size: .9375rem;
    font-weight: 500;
    color: var(--text-secondary);
    text-decoration: none;
    border-left: 3px solid transparent;
    transition: background-color .15s ease,color .15s ease,border-color .15s ease;
    cursor: pointer
}

[data-docs-route] .navigation-subgroup .navigation-item {
    padding: 6px 16px 6px 28px;
    font-size: .875rem;
    font-weight: 400
}

[data-docs-route] .navigation-item:hover:not(.navigation-item--disabled) {
    background-color: var(--surface-secondary);
    color: var(--text-primary)
}

[data-docs-route] .navigation-item:focus-visible {
    outline: 2px solid var(--border-focus);
    outline-offset: -2px;
    border-radius: 2px
}

[data-docs-route] .navigation-item--active {
    color: var(--interactive-primary);
    font-weight: 500;
    background-color: var(--surface-secondary);
    border-left-color: var(--interactive-primary)
}

[data-docs-route] .navigation-item--disabled {
    color: var(--text-tertiary);
    cursor: default;
    pointer-events: none
}

[data-docs-route] .navigation-item__label {
    flex: 1
}

[data-docs-route] .navigation-item__badge {
    display: inline-flex;
    align-items: center;
    padding: 2px 6px;
    font-size: 10px;
    font-weight: 500;
    letter-spacing: .02em;
    color: var(--text-tertiary);
    background-color: var(--surface-tertiary);
    border-radius: 4px;
    white-space: nowrap
}

[data-docs-route] .navigation-contextual {
    padding: 8px 0
}

[data-docs-route] .navigation-subgroup {
    margin-top: 20px
}

[data-docs-route] .navigation-subgroup__header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    width: 100%;
    padding: 10px 16px 6px;
    border: none;
    background: none;
    font-family: var(--font-sans);
    font-size: 11px;
    font-weight: 600;
    letter-spacing: .05em;
    text-transform: uppercase;
    color: var(--text-tertiary);
    transition: color .15s ease
}

[data-docs-route] .navigation-subgroup__header:hover {
    color: var(--text-secondary)
}

[data-docs-route] .navigation-subgroup__header:focus-visible {
    outline: 2px solid var(--border-focus);
    outline-offset: -2px;
    border-radius: 4px
}

[data-docs-route] .navigation-subgroup__title {
    flex: 1;
    text-align: left
}

@media (max-width: 767px) {
    [data-docs-route] .navigation-sidebar {
        display:none
    }
}

[data-docs-route] .mobile-nav-hamburger {
    display: none;
    align-items: center;
    justify-content: center;
    width: 44px;
    height: 44px;
    border: none;
    background: none;
    cursor: pointer;
    color: var(--text-primary);
    border-radius: 8px;
    transition: background-color .15s ease
}

[data-docs-route] .mobile-nav-hamburger:hover {
    background-color: var(--surface-secondary)
}

[data-docs-route] .mobile-nav-hamburger:focus-visible {
    outline: 2px solid var(--border-focus);
    outline-offset: 2px;
    border-radius: 8px
}

@media (max-width: 767px) {
    [data-docs-route] .mobile-nav-hamburger {
        display:flex
    }
}

[data-docs-route] .mobile-nav-overlay {
    position: fixed;
    inset: 0;
    z-index: 100;
    display: flex
}

[data-docs-route] .mobile-nav-backdrop {
    position: fixed;
    inset: 0;
    background-color: rgba(0,0,0,.5);
    animation: docs-mobile-nav-fade-in .2s ease
}

[data-docs-route] .mobile-nav-panel {
    position: fixed;
    top: 0;
    left: 0;
    bottom: 0;
    width: 100%;
    max-width: 320px;
    background-color: var(--surface-primary);
    box-shadow: 4px 0 16px rgba(0,0,0,.15);
    overflow-y: auto;
    animation: docs-mobile-nav-slide-in .25s ease;
    z-index: 101
}

@media (max-width: 400px) {
    [data-docs-route] .mobile-nav-panel {
        max-width:100%
    }
}

[data-docs-route] .mobile-nav-panel__header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 12px 16px;
    border-bottom: 1px solid var(--border-default);
    height: var(--docs-header-height,64px)
}

[data-docs-route] .mobile-nav-close {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 44px;
    height: 44px;
    border: none;
    background: none;
    cursor: pointer;
    color: var(--text-primary);
    border-radius: 8px;
    transition: background-color .15s ease
}

[data-docs-route] .mobile-nav-close:hover {
    background-color: var(--surface-secondary)
}

[data-docs-route] .mobile-nav-close:focus-visible {
    outline: 2px solid var(--border-focus);
    outline-offset: 2px;
    border-radius: 8px
}

[data-docs-route] .mobile-nav-panel__content {
    padding: 16px 0
}

[data-docs-route] .mobile-nav-section {
    margin-bottom: 4px
}

[data-docs-route] .mobile-nav-section__header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    width: 100%;
    padding: 10px 16px;
    border: none;
    background: none;
    cursor: pointer;
    font-family: var(--font-sans);
    font-size: 13px;
    font-weight: 600;
    letter-spacing: .025em;
    text-transform: uppercase;
    color: var(--text-secondary);
    transition: color .15s ease
}

[data-docs-route] .mobile-nav-section__header:hover {
    color: var(--text-primary)
}

[data-docs-route] .mobile-nav-section__header:focus-visible {
    outline: 2px solid var(--border-focus);
    outline-offset: -2px;
    border-radius: 4px
}

[data-docs-route] .mobile-nav-section__chevron {
    transition: transform .2s ease;
    color: var(--text-tertiary)
}

[data-docs-route] .mobile-nav-section__chevron--expanded {
    transform: rotate(180deg)
}

[data-docs-route] .mobile-nav-section__items {
    list-style: none;
    margin: 0;
    padding: 0 0 8px
}

[data-docs-route] .mobile-nav-item {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 10px 16px 10px 28px;
    font-size: 15px;
    font-weight: 400;
    color: var(--text-secondary);
    text-decoration: none;
    border-left: 3px solid transparent;
    transition: background-color .15s ease,color .15s ease,border-color .15s ease;
    cursor: pointer;
    min-height: 44px
}

[data-docs-route] .mobile-nav-item:hover:not(.mobile-nav-item--disabled) {
    background-color: var(--surface-secondary);
    color: var(--text-primary)
}

[data-docs-route] .mobile-nav-item:focus-visible {
    outline: 2px solid var(--border-focus);
    outline-offset: -2px;
    border-radius: 2px
}

[data-docs-route] .mobile-nav-item--active {
    color: var(--interactive-primary);
    font-weight: 500;
    background-color: var(--surface-secondary);
    border-left-color: var(--interactive-primary)
}

[data-docs-route] .mobile-nav-item--disabled {
    color: var(--text-tertiary);
    cursor: default;
    pointer-events: none
}

[data-docs-route] .mobile-nav-item__label {
    flex: 1
}

[data-docs-route] .mobile-nav-item__badge {
    display: inline-flex;
    align-items: center;
    padding: 2px 6px;
    font-size: 10px;
    font-weight: 500;
    letter-spacing: .02em;
    color: var(--text-tertiary);
    background-color: var(--surface-tertiary);
    border-radius: 4px;
    white-space: nowrap
}

@keyframes docs-mobile-nav-fade-in {
    0% {
        opacity: 0
    }

    to {
        opacity: 1
    }
}

@keyframes docs-mobile-nav-slide-in {
    0% {
        transform: translateX(-100%)
    }

    to {
        transform: translateX(0)
    }
}

[data-docs-route] .main-content {
    margin-left: var(--docs-sidebar-width,280px);
    margin-top: var(--docs-header-height,64px);
    padding: 32px;
    min-height: calc(100vh - var(--docs-header-height, 64px))
}

@media (max-width: 767px) {
    [data-docs-route] .main-content {
        margin-left:0
    }
}

[data-docs-route] .skip-link {
    position: absolute;
    top: -40px;
    left: 0;
    z-index: 1000;
    padding: 8px 16px;
    background-color: var(--interactive-primary);
    color: var(--ui-white);
    font-size: 14px;
    font-weight: 500;
    text-decoration: none;
    border-radius: 0 0 4px 0;
    transition: top .2s ease
}

[data-docs-route] .skip-link:focus {
    top: 0
}

[data-docs-route] [data-homepage-active] {
    --homepage-hero-bg: #F4F8FF;
    --homepage-dot-color: rgba(37,105,236,0.08)
}

.dark [data-docs-route] [data-homepage-active],[data-docs-route].dark [data-homepage-active] {
    --homepage-hero-bg: #0A1628;
    --homepage-dot-color: rgba(37,105,236,0.12)
}

[data-docs-route]:has([data-homepage-active]) .docs-site-header,[data-docs-route]:has([data-homepage-active]) .navigation-sidebar {
    display: none
}

[data-docs-route]:has([data-homepage-active]) #main-content {
    margin-left: 0;
    margin-top: 0;
    padding: 0;
    max-width: none
}

[data-docs-route]:has([data-no-sidebar]) .main-content {
    margin-left: 0
}

[data-docs-route] .spacing-scale {
    display: flex;
    flex-direction: column;
    gap: .75rem
}

[data-docs-route] .spacing-entry {
    display: flex;
    align-items: center;
    gap: 1rem
}

[data-docs-route] .spacing-entry__label {
    display: flex;
    align-items: baseline;
    gap: .5rem;
    min-width: 10rem
}

[data-docs-route] .spacing-entry__variable {
    font-family: var(--font-mono);
    font-size: .875rem;
    color: var(--text-primary)
}

[data-docs-route] .spacing-entry__measurement {
    font-size: .75rem;
    color: var(--text-tertiary);
    white-space: nowrap
}

[data-docs-route] .spacing-entry__bar-container {
    flex: 1;
    display: flex;
    align-items: center
}

[data-docs-route] .spacing-entry__bar {
    height: .5rem;
    background-color: var(--interactive-primary);
    border-radius: 2px;
    min-width: 2px
}

[data-docs-route] .text-muted-foreground {
    color: var(--muted-foreground,#5C6066)!important
}

[data-docs-route] .text-foreground {
    color: var(--foreground,#000714)!important
}

[data-docs-route] .text-card-foreground {
    color: var(--card-foreground,#000714)!important
}

[data-docs-route] .text-primary {
    color: var(--primary,#2569EC)!important
}

[data-docs-route] .text-primary-foreground {
    color: var(--primary-foreground,#FFFFFF)!important
}

[data-docs-route] .text-secondary-foreground {
    color: var(--secondary-foreground,#000714)!important
}

[data-docs-route] .text-accent-foreground {
    color: var(--accent-foreground,#000714)!important
}

[data-docs-route] .text-destructive {
    color: var(--destructive,#BF002E)!important
}

[data-docs-route] .text-destructive-foreground {
    color: var(--destructive-foreground,#FFFFFF)!important
}

[data-docs-route] .text-popover-foreground {
    color: var(--popover-foreground,#000714)!important
}

[data-docs-route] .text-success {
    color: var(--success,#08874A)!important
}

[data-docs-route] .text-warning {
    color: var(--warning,#B45209)!important
}

[data-docs-route] .text-info {
    color: var(--info,#2569EC)!important
}

[data-docs-route] .bg-background {
    background-color: var(--background,#FFFFFF)!important
}

[data-docs-route] .bg-card {
    background-color: var(--card,#FFFFFF)!important
}

[data-docs-route] .bg-muted {
    background-color: var(--muted,#F0F0F2)!important
}

[data-docs-route] .bg-primary {
    background-color: var(--primary,#2569EC)!important
}

[data-docs-route] .bg-secondary {
    background-color: var(--secondary,#F0F0F2)!important
}

[data-docs-route] .bg-accent {
    background-color: var(--accent,#F0F0F2)!important
}

[data-docs-route] .bg-destructive {
    background-color: var(--destructive,#BF002E)!important
}

[data-docs-route] .bg-popover {
    background-color: var(--popover,#FFFFFF)!important
}

[data-docs-route] .bg-muted\/30 {
    background-color: color-mix(in srgb,var(--muted,#F0F0F2) 30%,transparent)!important
}

[data-docs-route] .bg-muted\/50 {
    background-color: color-mix(in srgb,var(--muted,#F0F0F2) 50%,transparent)!important
}

[data-docs-route] .bg-primary\/10 {
    background-color: color-mix(in srgb,var(--primary,#2569EC) 10%,transparent)!important
}

[data-docs-route] .bg-primary\/20 {
    background-color: color-mix(in srgb,var(--primary,#2569EC) 20%,transparent)!important
}

[data-docs-route] .border-border {
    border-color: var(--border,#DCDEE0)!important
}

[data-docs-route] .border-input {
    border-color: var(--input-border,#8F9295)!important
}

[data-docs-route] .border-primary {
    border-color: var(--primary,#2569EC)!important
}

[data-docs-route] .border-destructive {
    border-color: var(--destructive,#BF002E)!important
}

[data-docs-route] .border-muted {
    border-color: var(--muted,#F0F0F2)!important
}

[data-docs-route] .divide-y>:not(:first-child) {
    border-color: var(--border,#DCDEE0)!important
}

[data-docs-route] .hover\:bg-muted:hover {
    background-color: var(--muted,#F0F0F2)!important
}

[data-docs-route] .hover\:bg-accent:hover {
    background-color: var(--accent,#F0F0F2)!important
}

[data-docs-route] .hover\:text-primary:hover {
    color: var(--primary,#2569EC)!important
}

[data-docs-route] .hover\:text-foreground:hover {
    color: var(--foreground,#000714)!important
}

[data-docs-route] .hover\:bg-primary:hover {
    background-color: var(--primary-hover,#1E54BD)!important
}

[data-docs-route] .ring-ring {
    --tw-ring-color: var(--ring,#2569EC)!important
}

[data-docs-route] .ring-primary {
    --tw-ring-color: var(--primary,#2569EC)!important
}

[data-docs-route] .focus-visible\:ring-ring:focus-visible {
    --tw-ring-color: var(--ring,#2569EC)!important
}

[data-docs-route] .rounded-2xl {
    border-radius: 1rem!important
}

[data-docs-route] .rounded-xl {
    border-radius: .75rem!important
}

[data-docs-route] .rounded-lg {
    border-radius: .625rem!important
}

[data-docs-route] .rounded-md {
    border-radius: .5rem!important
}

[data-docs-route] .rounded-sm {
    border-radius: .375rem!important
}

[data-docs-route] .rounded-full {
    border-radius: 9999px!important
}

[data-docs-route] .shadow-sm {
    box-shadow: 0 1px 2px 0 rgba(0,0,0,.05)!important
}

[data-docs-route] .shadow-md {
    box-shadow: 0 4px 6px -1px rgba(0,0,0,.1),0 2px 4px -2px rgba(0,0,0,.1)!important
}

[data-docs-route] .tile-shadow {
    box-shadow: var(--shadow-tile)!important
}

[data-docs-route] .text-xs {
    font-size: .75rem!important;
    line-height: 1rem!important
}

[data-docs-route] .text-sm {
    font-size: .875rem!important;
    line-height: 1.25rem!important
}

[data-docs-route] .text-base {
    font-size: 1rem!important;
    line-height: 1.5rem!important
}

[data-docs-route] .text-lg {
    font-size: 1.125rem!important;
    line-height: 1.75rem!important
}

[data-docs-route] .text-xl {
    font-size: 1.25rem!important;
    line-height: 1.75rem!important
}

[data-docs-route] .text-2xl {
    font-size: 1.5rem!important;
    line-height: 2rem!important
}

[data-docs-route] .text-3xl {
    font-size: 1.875rem!important;
    line-height: 2.25rem!important
}

[data-docs-route] .font-normal {
    font-weight: 400!important
}

[data-docs-route] .font-medium {
    font-weight: 500!important
}

[data-docs-route] .font-semibold {
    font-weight: 600!important
}

[data-docs-route] .font-bold {
    font-weight: 700!important
}

[data-docs-route] .uppercase {
    text-transform: uppercase!important
}

[data-docs-route] .tracking-wider {
    letter-spacing: .05em!important
}

[data-docs-route] .tracking-wide {
    letter-spacing: .025em!important
}

[data-docs-route] .tabular-nums {
    font-variant-numeric: tabular-nums!important
}

[data-docs-route] [class*=tile-shadow] {
    box-shadow: var(--shadow-tile,0 0 0 1px rgba(0,0,0,.08),0 2px 8px -2px rgba(0,0,0,.06),0 6px 12px -2px rgba(0,0,0,.06))!important
}

[data-docs-route] [class*="bg-[var(--warning-subtle"] {
    background-color: #FCF0E6!important
}

[data-docs-route] [class*="bg-[var(--success-subtle"] {
    background-color: #DAECE3!important
}

[data-docs-route] [class*="bg-[var(--info-subtle"] {
    background-color: #D3E1FB!important
}

[data-docs-route] [class*="bg-[var(--destructive-subtle"] {
    background-color: #FFF1F0!important
}

[data-docs-route] [class*="bg-[var(--primary-subtle"] {
    background-color: #F4F7FE!important
}

[data-docs-route] [class*="bg-[var(--input)"] {
    background-color: #F9F9F9!important
}

[data-docs-route] [class*="bg-[var(--muted)"] {
    background-color: #F0F0F2!important
}

[data-docs-route] [class*="bg-[var(--dashboard-background)"] {
    background-color: #F9F9F9!important
}

.dark [data-docs-route] [class*="bg-[var(--input)"] {
    background-color: #1f2937!important
}

.dark [data-docs-route] [class*="bg-[var(--dashboard-background)"],.dark [data-docs-route] [class*="bg-[var(--muted)"] {
    background-color: #111827!important
}

[data-docs-route] [class*="bg-[var(--ui-grey-06)"] {
    background-color: #C7C9CB!important
}

[data-docs-route] [class*="bg-[var(--chart-1)"] {
    background-color: #2567EC!important
}

[data-docs-route] [class*="bg-[var(--chart-2)"] {
    background-color: #00D796!important
}

[data-docs-route] [class*="bg-[var(--chart-3)"] {
    background-color: #FFB422!important
}

[data-docs-route] [class*="bg-[var(--chart-4)"] {
    background-color: #FF4631!important
}

[data-docs-route] [class*="bg-[var(--chart-5)"] {
    background-color: #937EFF!important
}

[data-docs-route] [class*="bg-muted/50"] {
    background-color: rgba(240,240,242,.5)!important
}

[data-docs-route] [class*="bg-muted/30"] {
    background-color: rgba(240,240,242,.3)!important
}

[data-docs-route] [class*="bg-primary/5"] {
    background-color: rgba(37,105,236,.05)!important
}

[data-docs-route] [class*="bg-primary/10"] {
    background-color: rgba(37,105,236,.1)!important
}

[data-docs-route] [class*="bg-primary/20"] {
    background-color: rgba(37,105,236,.2)!important
}

[data-docs-route] [class*="bg-muted-foreground/20"] {
    background-color: rgba(92,96,102,.2)!important
}

[data-docs-route] [class*="bg-[var(--destructive)]/10"] {
    background-color: rgba(191,0,46,.1)!important
}

[data-docs-route] [class*="text-[var(--success)"] {
    color: #08874A!important
}

[data-docs-route] [class*="text-[var(--destructive)"] {
    color: #BF002E!important
}

[data-docs-route] [class*="text-[var(--warning)"] {
    color: #B45209!important
}

[data-docs-route] [class*="text-[var(--ui-black)"] {
    color: #000714!important
}

[data-docs-route] [class*="text-[var(--ui-grey-01)"] {
    color: #37393D!important
}

[data-docs-route] [class*="text-[var(--text-secondary)"],[data-docs-route] [class*="text-[var(--ui-grey-02)"] {
    color: #5C6066!important
}

[data-docs-route] [class*="text-[var(--ui-primary)"] {
    color: #2569EC!important
}

[data-docs-route] [class*="border-[var(--border)"],[data-docs-route] [class*="border-[var(--ui-grey-07)"] {
    border-color: #DCDEE0!important
}

[data-docs-route] [class*="border-[var(--ui-grey-06)"] {
    border-color: #C7C9CB!important
}
