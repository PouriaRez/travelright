# TravelRight — agent guidelines

## Mobile first

- **Design and build mobile first**, then enhance for `sm:` / `md:` / `lg:` breakpoints.
- Default layout, spacing, and touch targets should feel right on small screens before desktop polish.
- Test interactive flows (nav, chat, forms) at narrow widths first.

## Auth and chat access

- **Marketing and planner pages stay public** (home, mission, destinations, planner/chat). Do not gate route access behind login in middleware for these paths.
- **Login required to plan:** Signed-out users may open `/gather/information`, but they cannot type, send messages, use suggestions, or start new chats until they sign in.
  - Show the **login modal** (Google sign-in), not a full-page redirect.
  - After a successful sign-in, close the login modal automatically.
- **Signed-in users** have full chat access (subject to rate limits on `/api/chat`).
- **Chats belong to the signed-in user:** Load and save chats through authenticated routes backed by Neon. Do not persist chats in local storage. After logout, the planner shows no chats; the account keeps them for the next login.
- Enforce login on **both** the client (UX + modal) and chat APIs (`POST /api/chat`, `/api/chats`, `/api/chats/[id]`) (return `401` with `code: LOGIN_REQUIRED`).
