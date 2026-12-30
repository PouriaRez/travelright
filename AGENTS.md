# TravelRight — agent guidelines

## Mobile first

- **Design and build mobile first**, then enhance for `sm:` / `md:` / `lg:` breakpoints.
- Default layout, spacing, and touch targets should feel right on small screens before desktop polish.
- Test interactive flows (nav, chat, forms) at narrow widths first.

## Auth and chat access

- **Marketing and app pages stay public** (home, mission, destinations, planner/chat). Do not gate route access behind login in middleware for these paths.
- **Guest chat limit:** Signed-out users may complete **one** assistant reply (one user message → one response). After that:
  - Block further messages, new chats, and switching chats until they sign in.
  - Show the **login modal** (Google sign-in), not a full-page redirect.
- **Signed-in users** have full chat access (subject to rate limits on `/api/chat`).
- Enforce the guest limit on **both** the client (UX + modal) and **`POST /api/chat`** (return `401` with `code: LOGIN_REQUIRED`).