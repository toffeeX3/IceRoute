<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Project rules

- Company facts (name, address, contacts, team, Formspree endpoint) live in `src/lib/site.ts`; pages read from it. Why: one edit renames or re-contacts the whole site.
- The 11 analysis anchors live in `ANALYSIS` in `src/lib/site.ts`; headings use `<AnchorHeading k=...>` and the footer maps the same list. The `id`/`en` names are plain company-site wording, not course-topic names, and so are the `anchor` ids. Why: link label, section title and id must always match.
- All visible copy is bilingual via `const { t } = useLang()` and `t("Indonesia", "English")`; Indonesian is the SSR default and the saved language applies after mount. Why: avoids hydration mismatch.
- Fictional figures render `<SimBadge />`; real-world figures render `<Source>` with institution and period; unknown real figures render `<Placeholder />`. Why: user's data-labelling rule.
- Shared page pieces are in `src/components/site/` (ui, Navbar, Footer, ContactForm, Charts). Charts wrap recharts through `SimpleLine`/`SimpleBar`.
- Every route sets its head with `pageHead()` from `src/lib/seo.ts`.
- Motion lives in `src/components/site/Motion.tsx` (`Reveal`, `CountUp`, `ClickRipple`) and the "Motion" section of `src/styles.css` (`card-lift`, `price-pop`, `btn-press`, `nav-link`, `hero-in`, `hero-zoom`); new cards, prices and buttons reuse these classes. Why: one consistent feel, and reduced-motion is handled in one place.
- `SimBadge` carries `sim-badge`; on hover-capable devices it shows only while its direct parent or its own `card-lift` card is hovered, never for a whole section. Data in a `sim-host` wrapper (Block with `sim` sets it) that has no badge of its own gets the cursor-following label from `SimHoverLabel` (mounted in `__root.tsx`), per card, table row, list item or `rounded-*` box. Why: user wants the label only on the exact data being hovered.

- Customer orders use the dedicated public `/pesan` form and `orders.functions.ts`; private admin reads/updates require authenticated middleware plus a server-side role check, with RLS as a second boundary. Why: a page guard alone does not secure customer data.
- Admin UI lives under `_authenticated` at `/admin`, with `/auth` public; the root owns one identity-transition listener and hides company navigation on those two screens. Why: protected routes survive refresh and sign-out clears private caches.
- Keep service options and order validation in `src/lib/orders.ts`; database migrations own role/order schemas and simulated seed rows. Why: browser and server enforce the same input contract without page-load seeding.
