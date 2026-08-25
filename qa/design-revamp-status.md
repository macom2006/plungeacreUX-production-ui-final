# Design revamp — phase status

Branch: `design/phase-1-tokens-and-type`. Reference bundle: `design_handoff_plunge_care`
(canvases are the pixel source of truth; `AGENTS.md` §3 colour and §17 font families are
superseded per the product-owner decision recorded in the bundle README — everything else
in `AGENTS.md` still binds).

| Phase | Status | Notes |
| --- | --- | --- |
| 1 · Tokens & type | Done | Teal/slate palette, Outfit/Inter, app + public ramps, radii, shadows, 44px rule |
| 2 · Patient portal | Done (fidelity passes pending for 21c–21i) | Shell + Overview to 21a, Care Requests to 21b; other routes inherit restyled primitives |
| 3 · Auth restyle | **Partial** | See below |
| 4 · Provider onboarding | Done | t24: four steps + awaiting-approval; DEA omitted pending product approval |
| 5 · Provider portal | Done | 19a/20a/22a fidelity on dashboard, request detail, prescriptions; drawn state refs (19c) pending |
| 6 · Admin console | Done | 25a/26a/27c; drawn state refs (26k) pending |
| 7 · Public site | Partial | Existing pages re-tokened; the drawn rebuild + ~12 new routes + 17 catalog pages are a separate PR series |
| 8 · Verification | Partial | Responsive behaviour built in; formal 1280/1024/768 proofs, 200% zoom and reduced-motion audits outstanding |

## Outstanding phase 3 scope (auth)

The repo ships one auth-adjacent surface today (`/sign-in` access page), which is
token-restyled only, per the restyle-only rule. The design additionally draws — see `24f`
in `Plunge Care Onboarding.dc.html` — and the following remain **unbuilt**:

- Registration
- MFA enrollment
- MFA challenge
- Password recovery

These must keep current structure, flow, security logic, and MFA gating exactly as they
are when real auth lands. **Sign out** belongs to this scope: canvases draw it on the
provider and admin top bars and the patient sidebar, but no sign-out behaviour exists in
the app today and shipped screens must not grow behaviour — the control ships with real
auth. `TODO(auth-phase)` markers sit at each drawn location.

## Other recorded omissions

- Video Visits: excluded by AGENTS.md §13 — no nav entry, no infrastructure.
- DoseSpot: drawn throughout the provider surface but not referenced in the repo or
  AGENTS.md; integration existence must be confirmed before the Prescriptions route is
  wired to anything real.
