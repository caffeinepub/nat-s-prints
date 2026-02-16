# Specification

## Summary
**Goal:** Make the admin panel passwordless and restrict all admin access and product management operations to a single owner identity (Internet Identity Principal).

**Planned changes:**
- Update backend admin authorization to allow admin product operations only for the stored owner Principal; reject all non-owner calls regardless of any password input.
- Add backend one-time ownership claiming: if no owner is set, allow the first authenticated caller to set themselves as owner; once set, prevent any overwrite attempts.
- Remove the admin password prompt from the Admin UI and gate the /admin page purely by login state + backend owner status (owner sees admin UI; non-owner sees access denied; logged-out users see a login-required message with a login path).
- Update frontend admin product mutations to run only when the caller is confirmed as the owner, removing any password/session-based unlocking behavior.

**User-visible outcome:** Visiting /admin no longer shows a password prompt; the owner immediately sees product management, while logged-out users are prompted to log in and logged-in non-owners see an English “Access denied” message and cannot manage products.
