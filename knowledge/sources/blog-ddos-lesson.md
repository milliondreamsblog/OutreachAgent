# Blog essay — "We accidentally DDoS'd our own backend. Here's what we learned."

- **Source:** https://milliondreams.vercel.app/blog/ddos-lesson (mirrored on Substack `@akshatdarshi`)
- **Tag:** #engineering · **Published:** Apr 2025 · ~5 min read
- **Why this matters:** This is the single best sample of Akshat's real writing voice AND a strong technical-credibility artifact. It ties directly to the `Roborumble3.0` GitHub repo.

## Voice signature (observed)
- Confessional / self-critical opener ("I want to start with a confession.")
- Very short sentences and deliberate fragments for punch: *"It was not."*, *"Every. Single. Page."*
- Teaches through a concrete failure, not abstraction. Names the concept (fan-out, static boundaries, request dedup) then shows the exact before/after code.
- Uses real numbers as anchors: 26,000 page views, 200+ registrations, zero downtime.
- Analogies that land ("Like hiring someone to Google 'what is 2+2' every time a customer walked into your store.")
- Humble but authoritative; ends with actionable questions + a soft CTA.
- No corporate filler, no hype, no em-dash crutch. Plain, warm, direct.

## Full text (verbatim voice sample)

> I want to start with a confession.
>
> When Vercel sent us that email, my first instinct was to blame the traffic. We just got too popular too fast. That felt good to believe. It felt like a success problem.
>
> It was not.
>
> The traffic did not break us. We broke ourselves. And it took staring at our own codebase for a long, uncomfortable hour to admit that.
>
> This is the post I wish existed before we shipped.
>
> **A little context.** Our college runs a robotics fest every year. This time, our team decided to build the platform ourselves. No templates. No WordPress. No shortcuts. We wanted it to feel like a robot battlefield. Three.js particle backgrounds that shift when you scroll. Glitch text animations that fire letter-by-letter on load. A full admin dashboard. Payment flow. Team management. Email notifications. We shipped it. It looked incredible. People shared it. Then 26,000 page views happened in a few days. And then the bill came.
>
> **The part where I have to be honest with myself.** Every page called `/api/auth/me` on mount, client-side. Every. Single. Page. I did not think much of it when I wrote it. The tutorials I learned from wrote it this way. It worked in development. It worked when ten people tested it. What I did not understand is what happens when you multiply that pattern by 26,000 people across 5 pages each. We were paying compute to answer the same question repeatedly. Like hiring someone to Google "what is 2+2" every time a customer walked into your store.
>
> **The concept that explained everything: fan-out.** One user action triggers a cascade of downstream calls. At small scale it is invisible. At real scale, it compounds. We had fan-out at three layers: no static boundary (public pages re-rendered per visit), auth on every page load (raw DB hit pretending to be an auth check), and no request deduplication. Three fan-out layers, multiplied, at 26,000 visits. That is not a scaling problem. That is an architecture problem that traffic finally made visible.
>
> **How we actually fixed it.** Fix 1 — make public pages static (`export const revalidate = 3600`), highest-leverage change, took twenty minutes: 26,000 visits now costs 1 DB call per hour. Fix 2 — stop fetching auth client-side; read the session from a signed cookie server-side (`getSession(cookies())`), verified at the edge in microseconds. Fix 3 — cache DB queries that do not change (`unstable_cache(...)`, revalidate 3600) — noting it is still experimental and Next.js is moving toward a `use cache` directive.
>
> **What I actually took away from this.** You can ship something that looks finished and still have fundamental architectural gaps. Our site looked stunning. Underneath, it was quietly burning compute on questions it already knew the answers to. The tutorials that taught me Next.js never mentioned static boundaries or where the server/client line should live. That is the gap between learning a framework and understanding the system underneath it. I am still learning that.
>
> **If you are building something similar,** ask three questions before you ship: Does this page need to be dynamic, or am I defaulting to "use client" out of habit? Where is my auth state being read, and is that the right layer? If 10,000 people loaded this page simultaneously, how many DB calls would fire? You just need to ask them before Vercel does.
>
> We shipped Robo Rumble 3.0 for 200+ registrations with zero downtime. The architecture mistakes were mine. The late nights fixing them were the whole team's. Grateful for every one of them.

## Second post (list only — full text not yet captured)
- **"Going Home"** — #diary — Jan 27, 2026 — ~5 min read. Personal/reflective register (contrast to the engineering post).
- Teaser for a future post: *"How we built a 3D particle background in React Three Fiber without destroying our Lighthouse score."*
