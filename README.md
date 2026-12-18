# CareMedic

Connected hospital operations foundation built for React 18, Vite, TypeScript and OnSpace Cloud. This is not a certified clinical system or a complete production HMS.

## Implemented

- Email OTP + password account creation, secure sign-in and sign-out. Default patient role; trusted project operator provisioning for nine staff/patient roles.
- PostgreSQL-backed room directory and row-locking room reservation RPC, practitioner directory, appointment requests, inventory entry, emergency reports, verified first-aid protocol retrieval, blood bank records, alerts, invoice retrieval and admin audit history.
- Database-enforced row-level permissions. Append-only audit table rejects authenticated insert, update and delete. Operational changes are logged by security-definer triggers; authenticated list access logs READ through a restricted RPC.
- Public overview uses exact database counts for registered rooms and verified doctors. Emergency counts are scoped by row-level permissions. No invented clinical records, locations, contact numbers, prices, stock or ETAs.
- Fifteen-second polling, source labels and synchronization timestamps, errors, skeletons and deterministic empty states. Ambulance signals older than 60 seconds, missing or invalid timestamps are stale.

## Appearance and assistant

The top bar now includes a light/dark toggle and Customize appearance controls: Light, Dark, System, Clinical teal, Forest green, Warm terracotta, rounded/crisp panels, and reduced motion. Preferences persist on this browser, synchronize across tabs, and apply before React starts to reduce theme flashing. System mode follows device changes. Blocked browser storage does not prevent session-only customization. Native inputs and toast notifications follow the selected mode.

Navigation, workflow cards, metrics, buttons, icons, table rows and the assistant launcher have hover/press feedback. Movement is disabled for device-level or application-level reduced-motion preferences. Keyboard focus and touch-sized controls remain visible in both modes.

The floating CareMedic assistant invokes the actual `care-assistant` OnSpace Cloud Edge Function, using OnSpace AI's `google/gemini-3-flash-preview`. Provider credentials stay server-side in the injected `ONSPACE_AI_API_KEY` and `ONSPACE_AI_BASE_URL`. The function supports public workflow guidance without requiring sign-in and never uses service-role credentials to retrieve clinical records. It reads only an anonymous-RLS public catalog: verified practitioners, exact available-room and verified blood-bank counts, protocol titles, and verified active alerts. Responses identify the data source and synchronization time. Database errors produce explicit unavailable states, not fabricated records.

Chat includes multi-turn context, question validation, pending feedback, retry, clear confirmation, Escape-to-close, focus restoration and actual workflow navigation links. Application conversation state is memory-only and cleared on account changes/reloads; chat content is not written to CareMedic tables or application logs. Messages are sent to OnSpace AI, so users must not submit PHI, identifiers, passwords or other sensitive data. AI responses can be wrong and are not diagnosis, treatment, clinical advice, or emergency dispatch. The assistant has no write/calling/booking tools and explains how to use the existing UI instead.

Server validation restricts message roles, conversation length and page paths. The service-role-only `care_ai_allow_request` RPC atomically permits eight requests per hashed network identifier per minute; proxy headers absent means a shared restrictive bucket. `care_ai_rate_limits` has RLS, no browser policies, and no chat content. Upstream failures, limits, missing configuration and timeouts produce actionable errors with request IDs. This is not a comprehensive abuse-prevention or compliance certification.

## Important limitations

No Next.js, FastAPI, Docker, Redis or WebSocket deployment is supported by this workspace. Use OnSpace Cloud REST and PostgreSQL APIs. No mock data is stored or displayed. The hospital architecture illustration is decorative, not a facility record.

Clinical EHR and laboratory entry are deliberately disabled until a reviewed AES-256-GCM serverless encryption design is implemented. Do not enter patient histories or identifiers into generic operational fields. MFA enforcement, encounter records, prescriptions, medication administration, clinician approval workflows, automated dispatch, encounter-linked first-aid persistence, offline protocols, invoice creation/payment, geospatial nearby search and integration gateways are not implemented.

Maps, telephony, SIP, SMS and consultation explicitly show unconfigured states. Adding a secret does not implement an integration. Sensitive credentials must remain in Cloud Secrets and serverless functions; never expose them as VITE_* variables. EMERGENCY_HOTLINE must be supplied by the hospital and validated before call activation.

## Role provisioning

A trusted project operator uses Cloud Data to find a verified user's public.user_profiles.id and adds a care_roles row with that user_id and a permitted role. Browser users cannot self-assign a role. Sign in again to load the role. Admins can create operational rooms, staff and alerts. Pharmacists and admins can create medicine records. Patients can request appointments or create emergency reports and reserve available rooms.

Doctor catalog entries stay invisible to anonymous visitors and appointment options until verified_at is set by a trusted hospital operator. Blood bank records and first aid protocols require verification timestamps. Alerts without verification are labeled unverified and expired alerts are hidden by database policy.

## Database concurrency and security

care_reserve_room locks the room FOR UPDATE, verifies Available status, inserts the booking and changes status inside one transaction. A partial unique index prohibits duplicate active reservations. The RPC accepts no caller-provided user ID; it uses auth.uid(). Only authenticated callers can execute it. Browser booking insert and room status update permissions are absent.

care_roles has no browser insert/update/delete policies. Never grant clients direct role writes. care_audit has admin-only reads and no client mutation grants. READ logs record access at the list level; this is not yet complete per-record clinical access/export auditing. Migration ownership can bypass RLS, so production needs operational separation and independent audit retention.

## Validation

`src/lib/access.test.ts` exports `runAccessTests()`, a dependency-free set of permission and telemetry assertions. In the Vite development preview's browser console, run `const checks = await import('/src/lib/access.test.ts'); console.table(checks.runAccessTests());`. Failed assertions throw descriptive errors; successful checks return named results. This helper is not automatically executed or bundled into the application. No test execution or build verification has been performed in this session.

Additional dependency-free browser checks: `const themes = await import('/src/lib/theme.test.ts'); console.table(themes.runThemeTests());` and `const chat = await import('/src/lib/assistant.test.ts'); console.table(chat.runAssistantTests());`. Server input tests can be run in an external Deno environment with `deno test supabase/functions/_shared/assistantInput.test.ts`. These tests have been added but not executed in this editor session; deployment and end-to-end AI behavior still require verification.

Check all three accents in both light/dark modes; refresh and verify persistence; switch the device theme in System mode; disable browser storage and verify session-only settings; use keyboard focus and Escape; verify reduced motion disables hover movement. Test assistant requests, multi-turn replies, retry after network failure, clear during a pending request, account-change clearing, source timestamps, zero-record database responses, and the request limit without inserting medical demo data. Confirm the assistant does not claim to book, call, dispatch, diagnose or access private records. Existing external integrations and unconfigured clinical modules remain unconfigured.

Before deployment, test database RLS as each role using separate authenticated sessions, verify unauthorized users cannot query medicines/ambulances/audit, run two simultaneous care_reserve_room requests against an operator-created Available room and verify exactly one succeeds, verify authenticated audit updates/deletes fail, and verify empty tables render deterministic empty states. Do not seed medical demo records. End-to-end security, concurrency and clinical validation are not yet automated.

## Deployment

OnSpace provisions VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY. Use Publish for the supported web deployment. Configure trusted users and actual verified hospital records through Cloud. Independent security, privacy, accessibility and clinical review is required before any hospital use.
