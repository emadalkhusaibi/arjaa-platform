# Shared page alignment and navigation

Updated 15 October 2026.

- Shared canvas uses `--page`: deep green `#071d18`, matching Destinations, or white in light mode. Removed page-specific canvas gradients and the different dark home hero/contact washes; cards retain surface contrast.
- Shared header: 62px tall, 16px top offset on desktop; 57px tall, 12px top offset on mobile. Common navigation spacing, responsive breakpoint, active underline and rounded keyboard focus.
- Inner-page content width: 1200px maximum with shared responsive gutters. Breadcrumbs and intro eyebrows share spacing.
- Inner-page headings: 64px maximum desktop, 40px mobile, medium weight, consistent line-height and secondary colour. Arabic uses its own line-height and no letter spacing.
- FAQ retains the previously requested centred Q&A artwork above its heading. The homepage retains its centred landing-page composition.
- Destinations header is now in normal flow, preventing overlap with breadcrumbs and opening content.
- Pathname changes use a 240ms opacity entrance. Reduced-motion disables it. Query/filter changes do not remount the route wrapper.
- Deliberate internal route links reset scroll before paint; section links resolve their target. Browser history retains native scroll restoration.

Verified through browser navigation: all inner routes share the background and heading size; desktop title baseline is 209px except the intentional FAQ artwork composition. Mobile Arabic routes fit 390px without horizontal overflow. Footer navigation resets to the top. Home programme anchor settles at the configured 120px offset. Back restores the prior footer position and forward settles at consultation's prior top position. Light theme persists across navigation. TypeScript and targeted ESLint pass.

Screenshots: `aligned-destinations.jpg`, `aligned-about.jpg`, `aligned-mobile-arabic.jpg`.
