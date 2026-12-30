# KSI Football Club — International Scouting Website

A premium, responsive public website and scouting destination for KSI Football Club. Development is isolated on the `ksi-official-website-premium` branch; the main branch and standalone scouting portfolio remain separate.

## Current development preview
- Premium club homepage and responsive navigation.
- Searchable player directory containing the ten supplied catalogue records.
- Basic profile detail dialogs with no public dates of birth or private contact details.
- Country Cup gallery with nine currently supplied YouTube links, including the Championship Film.
- Category filters for Championship, Goals, Attacking Play and Ball Control.
- Academy and club leadership sections.
- Scout enquiry form preview (not connected to a server or email delivery).

## Source and publishing safeguards
- Use only KSI-approved crest, photographs, staff information, player details and match media.
- Do not invent player statistics, height, nationality, preferred foot, match history or achievements.
- Some player records may relate to minors. Public player identity, photographs and footage require club review and applicable parent/guardian authorization before publication.
- Do not publish dates of birth, private contact details or confidential scouting notes on public pages.
- KSI-008 has no player photograph in the currently supplied asset archive. KSI-010 remains a provisional identity-pending record.
- Player-specific video attribution must only be added after identity is confirmed by the club.
- The current scout enquiry form is a visual preview; it does not submit or store information.

## Production requirements still outstanding
- Integrate and verify the official crest, stadium image and player photo assets.
- Complete protected admin authentication and media upload workflows.
- Connect a secure enquiry endpoint with validation, abuse protection and appropriate notifications.
- Add privacy, consent and content approval controls.
- Run a production build, automated checks, accessibility review, responsive browser QA and performance checks.
- Configure and verify a preview deployment before any separately approved production launch.

## Technology
Next.js App Router, React, TypeScript and Tailwind CSS. Never commit secrets or credentials.

## Working rule
Keep all changes on the dedicated development branch until reviewed. Do not modify the main branch or the separate offline KSI scouting portfolio without explicit authorization.
