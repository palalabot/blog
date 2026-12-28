// Newest first. Body items: paragraph string, {heading}, {code, label}, {callout}.
export const POSTS = [
  {
    slug: "learning-shopify-and-resilient-webhooks",
    title: "Learning Shopify, and why webhooks matter",
    description:
      "Shopify is approachable thanks to tidy docs and templates. The harder part is keeping webhooks reliable.",
    date: "2026-12-29",
    tags: ["Shopify", "Webhooks", "Next.js"],
    body: [
      "If Shopify has been sitting on your list of things to learn someday, I have good news from my side: it turned out to be easier than it looks from the outside. My thought on this is that a new platform feels large only until you find the front door, and Shopify has a very welcoming one.",
      { heading: "TLDR" },
      {
        callout:
          "The docs are neat, the templates give you a working start, and you can build in your own language. The part that deserves your care is webhooks: answer fast, expect duplicates and missed events, and reconcile on a schedule.",
      },
      { heading: "A friendly place to start" },
      "The [documentation](https://shopify.dev/docs) is a big reason I like working with it. It is well organised, and there are templates, so you are not left staring at an empty folder, wondering where to begin. Having worked with it, I find that the docs make it easy to get things done. The [app template](https://shopify.dev/docs/apps/build/scaffold-app) Shopify recommends uses React Router and takes care of much of the plumbing. That leaves your energy for working out what the store owner actually needs.",
      "I also like that Shopify is language agnostic at heart. Its [APIs](https://shopify.dev/docs/api) and webhooks work over ordinary HTTP, so you can build with the language you already know. If you prefer another stack, such as Next.js, you simply take on the authentication and webhook work yourself, which is a fair trade as long as you make it knowingly.",
      { heading: "Where it gets serious: webhooks" },
      "A webhook is Shopify telling your app that something happened, such as a product update. Receiving one feels wonderful the first time. Being sure you never lose one is where the real work, and my respect for it, begins.",
      "Shopify is open about this. [Delivery is not guaranteed](https://shopify.dev/docs/apps/build/webhooks), and neither is the order of events. Your app has five seconds to respond. A failed delivery is [retried 8 times over 4 hours](https://shopify.dev/docs/apps/build/webhooks/verify-deliveries), and after 8 consecutive failures, a subscription created through the Admin API is deleted.",
      "That last point is the one I would gently ask you to remember. We all have bad afternoons, and so do our servers. One of those can leave your app quietly hearing nothing at all.",
      { heading: "How to make them resilient" },
      "The good news is that a few careful habits go a long way. First, verify the signature on the raw request body. Second, save the event somewhere durable and reply right away, then do the slow work in the background. Third, expect the same delivery twice and use `X-Shopify-Webhook-Id` to skip the repeat.",
      {
        label: "Next.js route handler (a sketch; saveOnce is your own queue)",
        code: `import { createHmac, timingSafeEqual } from "node:crypto";

export async function POST(request) {
  const body = await request.text();
  const expected = createHmac("sha256", process.env.SHOPIFY_API_SECRET)
    .update(body)
    .digest();
  const received = Buffer.from(
    request.headers.get("x-shopify-hmac-sha256") ?? "",
    "base64",
  );

  if (
    received.length !== expected.length ||
    !timingSafeEqual(received, expected)
  ) {
    return new Response(null, { status: 401 });
  }

  // Store it under a unique id, so a repeat is ignored.
  await saveOnce(
    request.headers.get("x-shopify-webhook-id"),
    request.headers.get("x-shopify-topic"),
    body,
  );

  return new Response(null, { status: 200 });
}`,
      },
      "Finally, do not rely on webhooks alone. Run a reconciliation job that asks the GraphQL Admin API for everything changed since the last run, using `updated_at`. Check that your subscriptions still exist too, and declare them in `shopify.app.toml` where you can.",
      { heading: "The takeaway" },
      "Getting started with Shopify is the pleasant part, so please do not let it intimidate you. The craft is in what happens when something fails. Behind every store is a person trusting your app with their livelihood. They will rarely notice a good webhook handler, and will certainly notice a missing order or a stale product. Looking after that quietly is, to me, what being a good developer is about.",
    ],
  },
  {
    slug: "architecture-still-matters-with-ai",
    title: "Architecture still matters when AI writes code",
    description:
      "Without clear architecture, an LLM fills the gaps with its own choices. My view on design in the SDLC, and on Azure and AWS.",
    date: "2026-12-28",
    tags: ["Architecture", "AI", "Azure", "AWS"],
    body: [
      "Now that AI can write code, our design decisions matter even more.",
      { heading: "TLDR" },
      {
        callout:
          "Decide your architecture yourself, or the AI will decide for you. The work is also becoming as much about people as about code.",
      },

      { heading: "Decide first, then ask" },
      "An LLM is eager to help. When there is a gap, it will fill it with its own recommendation, which may not fit your system.",
      "My thought on this is to settle the design first: where the boundaries are, where the data lives, how the parts talk to each other. Write it down where the agent can read it. The AI then helps you build your design.",
      { heading: "It is getting easier" },
      "Models can now browse new documentation quickly, so learning a platform is not as difficult as it used to be. The question is now which platform suits you. It remains important to check what the model tells you.",
      { heading: "Azure: fewer clicks" },
      "If you prefer to work with fewer clicks, I recommend Azure. DevOps and project boards are well integrated, and Service Fabric made running services easier for me.",
      { heading: "AWS: more to learn" },
      "AWS seems to require learning its many checklists and options before a containerized deployment makes sense. My thought on this is that it could be much simpler, especially IAM and policies.",
      { heading: "More than code" },
      "My thought on this is that the future of our work is larger than coding. It will require more teamwork and communication.",
      "Roles are also merging. The forward deployed engineer is one example: a single person who handles the whole engagement with a client, from solution design and proposal to implementation. This matters most when you are the one proposing AI-based solutions.",
      {
        callout:
          "Pick what fits your team, own your design, and stay close to the people you are building for.",
      },
    ],
  },
  {
    slug: "fewer-lines-better-agents",
    title: "Fewer lines, better agents with Claude",
    description:
      "Claude needs less hand-holding than before. Keep CLAUDE.md short and about context, and build your own crew with the agents folder.",
    date: "2026-12-28",
    tags: ["AI", "Claude Code", "Agents"],
    body: [
      "Getting good results from AI once felt like writing an employee handbook. My thought on this is that we no longer need as much of that.",
      { heading: "TLDR" },
      {
        callout:
          "Keep CLAUDE.md short and useful. Do you want a crew of agents? A few small files can do it.",
      },

      { heading: "Think context, not rulebook" },
      "`CLAUDE.md` is how you tell Claude about your project. It reads the file as context, not as enforced rules, and adding more text does not help. The [Claude Code docs](https://code.claude.com/docs/en/memory) suggest keeping each file under 200 lines, because longer ones get followed less well.",
      "It is similar to briefing a new team member. Tell them what they cannot guess: the commands, your conventions and the unusual parts of the project. They can work out much of the rest.",
      { heading: "Build your own crew" },
      "Previously, getting agents to work as a team seemed to require long role prompts, or a framework such as CrewAI. Now you can build your own crew in Claude Code with [subagents](https://code.claude.com/docs/en/sub-agents): small Markdown files in `.claude/agents/`.",
      {
        code: `---
name: code-reviewer
description: Reviews changes for bugs and security problems
tools: Read, Glob, Grep
---

Review the change. Report real problems with file and line.`,
        label: ".claude/agents/code-reviewer.md",
      },
      "That file defines a complete team member. Roles have not disappeared; they have become shorter.",
      "CrewAI and similar frameworks can still make sense if you are building agents into your own application. For everyday development, I recommend trying the agents folder first.",
      { heading: "Build your own flow" },
      "A crew also needs an order of work. In Claude Code, you can declare that flow in a [skill](https://code.claude.com/docs/en/skills): a Markdown file that states the steps, which agent handles each one and when to stop.",
      {
        code: `---
name: ship-feature
description: Plan, build and review a feature
---

1. Ask the planner agent for a short plan. Wait for my approval.
2. Ask the builder agent to implement the plan and run the tests.
3. Ask the code-reviewer agent to review the changes.
4. If it finds problems, return to step 2, at most twice.
5. Summarize what changed and what is still open.`,
        label: ".claude/skills/ship-feature/SKILL.md",
      },
      "Add `planner.md` and `builder.md` to `.claude/agents/`, in the same format as the reviewer above. Then type `/ship-feature` and describe what you need.",
      { heading: "More examples" },
      "A bug fix flow, where the problem must be proven before it is fixed:",
      {
        code: `---
name: fix-bug
description: Reproduce, fix and verify a bug
---

1. Ask the tester agent to write a test that fails because of the bug.
2. If it cannot reproduce the bug, stop and ask me for details.
3. Ask the builder agent to fix the cause, not only the symptom.
4. Run all the tests and report the result.`,
        label: ".claude/skills/fix-bug/SKILL.md",
      },
      "A review flow, where several agents work at the same time:",
      {
        code: `---
name: review-all
description: Review the current changes from three angles
---

1. Run these agents in parallel on the current diff:
   security-reviewer, performance-reviewer and code-reviewer.
2. Merge their findings and remove duplicates.
3. List them from most to least serious. Do not change any code.`,
        label: ".claude/skills/review-all/SKILL.md",
      },
      "The same pattern works outside code. A writing flow could ask one agent to draft, another to check the facts, and then wait for your approval before publishing.",
      "Start small. Give each agent one job and only the tools it needs, state what each step passes to the next, and keep a human approval where a mistake would be costly.",
      "One limit is important. These steps are instructions that the model follows, not code that is guaranteed to run. If a flow must run the same way every time, write it in code, with a script, the Claude Agent SDK or CrewAI Flows.",
      { callout: "Give Claude good context, not more words." },
    ],
  },
  {
    slug: "websites-you-can-play",
    title: "Websites you can play",
    description:
      "2D HTML games could be a neat way to build new kinds of websites, where visitors play through the content instead of only scrolling it.",
    date: "2026-12-28",
    tags: ["Web", "Games", "Design"],
    body: [
      "Most websites ask us to do the same thing: scroll, read and look at pictures. My thought on this is that we could also play them.",
      { heading: "TLDR" },
      {
        callout:
          "2D HTML games could make websites something you explore. Keep the normal pages too, for anyone who just wants the facts.",
      },

      { heading: "Imagine this" },
      "You arrive on a site where a small character is waiting, and you guide it forward. There is a project to open, a skill to pick up and a door that leads to the contact page. You are exploring the site instead of only browsing it.",
      "It does not take much to start: HTML, CSS, some JavaScript and, if you wish, a canvas.",
      { heading: "Let people skip the game" },
      "Not everyone wants to finish a level to find your email address, and that is reasonable. Keep the plain pages there for keyboard users, screen readers, search engines and people in a hurry. The game is an additional way in.",
      "I have tried a small version of this with the hidden terminal game on this site. You can read about it in [Making my site more lively](/blog/making-the-site-more-lively).",
      {
        callout:
          "A website can be a place you explore, not just a page you read.",
      },
    ],
  },
  {
    slug: "how-quarkus-changed-my-view-of-java",
    title: "How Quarkus changed my view of Java",
    description:
      "I thought Java was slow and needed a huge machine. Working with Quarkus changed my mind.",
    date: "2026-12-28",
    tags: ["Java", "Quarkus", "Performance"],
    body: [
      "I once assumed that Java was slow and needed a very large machine. Working on Java microservices with Quarkus changed that view.",
      { heading: "TLDR" },
      {
        callout:
          "Java is not as slow or heavy as I once assumed. Give it enough resources and measure before you judge.",
      },

      { heading: "What I assumed" },
      "I associated Java with long startup times, heavy memory use and a large server just to keep an application running.",
      { heading: "What I saw" },
      "On a server, it performs well. In my experience it holds its own next to the Apache setups I know, as long as there's enough memory and disk space and the CPU can keep up. This is true of any application we run.",
      "Apache is a web server and Java is a language and runtime, so this is not a like-for-like benchmark. It is how it felt in practice.",
      { heading: "Where Quarkus helps" },
      "Quarkus does a lot of the setup work while building the app, so there is less to do at startup. It started faster and used less memory than I expected from Java.",
      "Dev mode is also helpful. It reloads your changes without repeated restarts.",
      { code: "./mvnw quarkus:dev", label: "terminal" },
      "If you need it to be leaner still, Quarkus can compile to a native executable with GraalVM. The build takes longer, so it is a trade-off.",
      { code: "./mvnw package -Dnative", label: "terminal" },
      { heading: "My view now" },
      {
        callout:
          "Do not dismiss Java as slow or expensive. Try it, measure your own app, then decide.",
      },
    ],
  },
  {
    slug: "atomic-habits-tldr",
    title: "Atomic Habits: a TLDR and why you should read it",
    description:
      "I like Atomic Habits by James Clear. A short summary of its main ideas, and why I recommend reading it.",
    date: "2026-12-24",
    tags: ["Books", "Habits"],
    body: [
      "I like Atomic Habits by James Clear. It is about how small actions, repeated, add up to big changes. I recommend reading it.",
      { heading: "TLDR" },
      {
        callout:
          "Make small improvements, build a system instead of only setting goals, and shape your surroundings so the good habit is the easy one.",
      },
      { heading: "Small gains compound" },
      "Getting 1% better every day makes you about 37 times better after a year. The number is an illustration, but the point holds: results arrive late, so keep going when you cannot see them yet.",
      { heading: "Systems over goals" },
      "A goal is the result you want. A system is what you do every day. Clear argues that you do not rise to the level of your goals, you fall to the level of your systems.",
      { heading: "Start with identity" },
      'Instead of "I want to read a book", think "I am a reader". Each time you do the habit, you cast a vote for that kind of person.',
      { heading: "The four laws of behavior change" },
      "Make it obvious: put the cue where you will see it. Make it attractive: pair it with something you enjoy. Make it easy: reduce the steps, and start with a version that takes two minutes. Make it satisfying: give yourself a small reward or track your streak.",
      "To break a bad habit, do the opposite: make it invisible, unattractive, difficult and unsatisfying.",
      { heading: "Read it" },
      "This summary is only the outline. The book has the examples that make the ideas stick, so read it, then pick one small habit and start today.",
    ],
  },
  {
    slug: "making-the-site-more-lively",
    title: "Making my site more lively",
    description:
      "The new getjoe.dev is more lively: a small terminal game, things that move, and simple text files for AI agents and people.",
    date: "2026-12",
    tags: ["Portfolio", "Next.js", "Design"],
    body: [
      "My old site worked. It showed my projects and my resume. But it felt a bit quiet, so I made it more lively and kept it easy to read.",
      { heading: "A small game" },
      "There is now a hidden terminal game. To get in, use the Konami code on your keyboard or on the one on the screen. You land in a small lab, where the computer opens the terminal and the shelf holds some books. At the computer it starts up, throws confetti and lets you type commands.",
      "Try `neofetch`, `ls` and `cat`. You can also ask `bs-cli` about Bayanihan Scrum. It is only a game, so you cannot break anything.",
      { heading: "Things that move" },
      "On the homepage, a terminal in the background types by itself. Cards move up when you point at them. I also added icons, a list of the tools I use and some flat 3D shadows. They are small changes, but the page feels more alive.",
      { heading: "For AI agents too" },
      "People like games, but AI agents do not need to play them. Everything the terminal says is also in [llms.txt](https://www.getjoe.dev/llms.txt), including the skills. There is also a [humans.txt](https://www.getjoe.dev/humans.txt) file that says who made the site.",
      {
        callout: "Fun for people, simple for machines, and easy to read.",
      },
    ],
  },
  {
    slug: "nodejs-built-ins-you-no-longer-install",
    title: "Node.js now ships what you used to npm install",
    description:
      "Recent Node.js versions run TypeScript, test your code and include SQLite out of the box. Fewer dependencies, less setup, same results.",
    date: "2026-12",
    tags: ["Node.js", "TypeScript", "Testing", "SQLite"],
    body: [
      "A new Node.js project used to start with a pile of dev dependencies: a TypeScript compiler, a test framework, a database driver. Recent versions of Node.js build many of these in. For small apps, scripts and services, you can skip a lot of that setup.",
      { heading: "Run TypeScript directly" },
      "Node.js can now run `.ts` files out of the box. It strips the type annotations at runtime and runs what is left, so you do not need `tsc` or `ts-node` just to execute a script.",
      { code: "node app.ts", label: "terminal" },
      "Two limits are worth knowing. Node does not type-check, so keep `tsc --noEmit` in CI if you want type errors caught. And it only strips types: syntax that needs real code generation, such as `enum` or `namespace`, needs an extra flag or a build step. Plain types, interfaces and annotations work fine.",
      { heading: "A test runner in the box" },
      "For most standard apps you no longer need Jest or Mocha. The built-in `node:test` module has `describe` and `it`, mocking, snapshot tests, watch mode and coverage reports.",
      {
        code: `import { describe, it } from "node:test";
import assert from "node:assert/strict";

describe("add", () => {
  it("adds two numbers", () => {
    assert.equal(1 + 2, 3);
  });
});`,
        label: "math.test.ts",
      },
      { code: "node --test --watch", label: "terminal" },
      "Big projects with heavy mocking or custom reporters may still want a full framework. For everything else, the built-in runner is fast and has no dependencies to keep updated.",
      { heading: "SQLite, built in" },
      "Node.js also includes a SQLite database through `node:sqlite`. It can use a file on disk or live entirely in memory, which is handy for tests, small tools and prototypes.",
      {
        code: `import { DatabaseSync } from "node:sqlite";

const db = new DatabaseSync(":memory:");
db.exec("CREATE TABLE notes (id INTEGER PRIMARY KEY, body TEXT)");
db.prepare("INSERT INTO notes (body) VALUES (?)").run("hello");
console.log(db.prepare("SELECT * FROM notes").all());`,
        label: "db.ts",
      },
      { heading: "Also worth knowing" },
      "A few older built-ins remove even more dependencies: `fetch` for HTTP requests, `--env-file=.env` instead of dotenv, and `node --watch` instead of nodemon.",
      { heading: "Check your version" },
      "These features arrived over several releases, and some are still marked experimental or print a warning. Use a current LTS version and check the Node.js docs for the exact status before relying on one in production.",
      {
        callout:
          "Before you npm install the usual stack, check whether Node.js already ships it.",
      },
    ],
  },
  {
    slug: "larakube-kubernetes-deploys",
    title: "LaraKube: Kubernetes deploys for Laravel, minus the homework",
    description:
      "LaraKube Desktop provisions a hardened server, deploys your Laravel app on Kubernetes and writes plain manifests into your repo. Here is why I like the idea.",
    date: "2026-12",
    tags: ["Laravel", "Kubernetes", "DevOps", "Self-hosting"],
    body: [
      "Kubernetes has always been the grown-up way to run apps, and the hardest one to start with. LaraKube tries to close that gap. It is a free, open-source desktop app for macOS, Windows and Linux that sets up a server, deploys your apps to it on Kubernetes, and needs no account or sign-up.",
      "Full disclosure: LaraKube is made by [Luchtech](https://luchtech.dev/), run by a friend of mine and a proud Laravel fanboy. So read my enthusiasm with that in mind.",
      { heading: "From laptop to production in four steps" },
      "The flow is short. Scaffold a project and run it on a local cluster with hot reload. Create a server on DigitalOcean, Hetzner, Google Cloud or AWS, or bring any fresh VPS over SSH. Add the tools you need. Then build the image, push it and roll it out, either by hand or from CI on every merge.",
      "The project's demo video shows a Kubernetes server going up in about three minutes. That is not instant, but compared with setting up a cluster by hand, it is close enough.",
      { heading: "Hardened by default" },
      "The server comes locked down: a UFW firewall, fail2ban, key-only SSH, Let's Encrypt certificates and nightly backups to any S3-compatible bucket. These are the chores teams skip under deadline pressure, and getting them for free matters more to me than the speed.",
      { heading: "No lock-in" },
      "This is the part I like most. LaraKube writes plain Kubernetes manifests into your repo, and your apps keep running without it. A single k3s server runs everything at first. When you outgrow it, the same setup moves to managed Kubernetes such as DOKS, GKE or EKS.",
      "That fits how I like to pick tools: the output is standard, readable and yours, so the team can understand it without the tool.",
      { heading: "More than a deploy tool" },
      "It can also install around 30 self-hosted tools with single sign-on, HTTPS, DNS and backups wired in: Forgejo for Git and CI, Outline for docs, Uptime Kuma, Grafana, Metabase, Vaultwarden and more. For a small team paying per seat for each of those, that is a real saving.",
      { heading: "Caveats" },
      "Laravel is where it started, and it now deploys a handful of other frameworks too. It is young, so check the docs for what is stable before you bet production on it. And if you want zero infrastructure work, the LaraKube docs themselves point to Laravel Cloud instead.",
      {
        callout:
          "Kubernetes without the homework, and plain manifests you can walk away with.",
      },
    ],
  },
  {
    slug: "laravel-rust-and-ai",
    title: "Why Laravel went Rust: riding the wave, not missing it",
    description:
      "Laravel announced a Rust version of the framework. My take as a Laravel developer: Rust is picking up, AI makes it practical, and Laravel chose to lead.",
    date: "2026-12",
    tags: ["Laravel", "Rust", "AI", "Opinion"],
    body: [
      "On December 1, 2026, Taylor Otwell announced the first beta of Laravel Rust. It is not a port of the PHP framework. It is Laravel reimagined in idiomatic Rust, on Axum and Tokio, with routing, sessions, auth, models, queues and mail. Laravel's own benchmarks put it at around 18 times faster than the PHP version on a minimal app.",
      { heading: "Rust is picking up" },
      "Rust has been one of the most admired languages among developers for years, and it keeps showing up in more places: tooling, infrastructure, and now web backends. My reading is that Laravel saw where this was heading and chose to ride the wave rather than be left behind. A framework that only speaks PHP risks watching its developers drift to other ecosystems.",
      { heading: "AI made the timing right" },
      "What kept most web teams away from Rust was how hard it is to write. AI changes that. Laravel says the new framework is designed for building with AI, and every new app ships with agent skills that teach coding agents how to write and test it. Otwell has said the Laravel team now writes Go and Rust thanks to AI. The cost of Rust dropped, so the speed is suddenly worth it.",
      { heading: "Understanding comes with the framework" },
      "A fair worry is whether teams will understand code in a harder language. My thought on this is that Laravel answers that the way it always has. The framework is written to its own ideals: clear conventions, a familiar structure, and good documentation. Laravel developers will recognize the shape of a Laravel Rust app, and the docs fill in the rest.",
      "That fits how I like to pick technology: tools that people can follow and learn from the docs, not ones that hide how they work.",
      { heading: "What I would do" },
      "It is a beta, and there is no conversion tool, so moving means rewriting. Laravel suggests running a PHP app and a Rust app side by side on the same database. I would start there: pick one slow part of a system, rebuild it in Laravel Rust with AI help, and see how it feels.",
      {
        callout:
          "Rust was coming either way. Laravel chose to bring its conventions and docs with it.",
      },
    ],
  },
  {
    slug: "ai-jobs-and-the-economy",
    title: "AI is not taking jobs directly. It is changing who gets hired.",
    description:
      "My opinion on AI and jobs: AI changes which experts companies pay for, so they can cut senior roles and train new people more cheaply than before.",
    date: "2026-12",
    tags: ["AI", "Jobs", "Opinion"],
    body: [
      "This is my opinion, not research. It started as an appendix to my Bayanihan Scrum paper, but it is a separate topic.",
      { heading: "TLDR" },
      {
        callout:
          "AI is changing who gets hired more than it's taking jobs. Being able to learn fast counts for a lot now.",
      },

      { heading: "Keep the people, add the tools" },
      "My thought on this is that companies can work alongside AI and keep their people. Staying competitive does not have to mean replacing anyone. It means giving people good tools.",
      { heading: "Not replaced, repriced" },
      "AI is not really taking jobs directly. What is changing is which highly paid experts a company feels it needs. If an assistant can carry much of the know-how, a company can cut down on senior developers and train new ones faster and cheaper than before.",
      "The economy adds pressure too, and AI often gets the blame for cuts that were coming anyway. The real shift is in who gets hired, and at what price.",
      { heading: "Learning speed over years" },
      "Years of experience used to carry a lot of weight. My thought on this is that they no longer do in the same way. What counts more is how quickly you can pick up new tools and still deliver, whatever tech stack you are asked to build in.",
      "Loyalty is still helpful. When people stay, the knowledge of a company's systems stays with them, which benefits the company. But more and more, companies value how fast you can adapt to new knowledge and requirements. So our careers are really up to us to figure out, maybe more than ever. The world is changing quickly.",
      { heading: "Not about the singularity" },
      "There is a mood that all of this ends in a singularity, like in the AI 2027 scenario (ai-2027.com). I am not writing about models or timelines. What I care about is people remaining in charge: who decides, who approves, and who is accountable.",
      "Those questions matter for the AI we have today, which is useful, sometimes wrong, and still needs our judgment.",
      { callout: "AI is a tool for people, not a reason to let them go." },
    ],
  },
  {
    slug: "bayanihan-scrum-code-review-story",
    title: "A hypothetical team, and a code review that took eleven minutes",
    description:
      "A made-up story of a Bayanihan Scrum team that keeps product, design and AI-written code aligned, so review is checking, not guessing.",
    date: "2026-12",
    tags: ["Bayanihan Scrum", "AI", "Code Review", "Agile"],
    body: [
      "This is a hypothetical story. The team and events are made up. It shows how Bayanihan Scrum should, in theory, allow more human collaboration and less stress, because reviewers only have to review code, not rebuild the intent behind it.",
      { heading: "The team" },
      "Six people: Liza, the product owner; Marco, the senior developer; Paolo and Bea, developers; Jun, QA; and Carla, the Scrum Master. They use AI for nearly everything, but people make the decisions, together.",
      { heading: "Discover: everyone asks" },
      "Operations asks for drivers to reschedule a failed delivery from the app. Liza shares a draft requirements.md in the daily collaboration session. The AI flags gaps: what if the new slot is full? Paolo, the junior, almost stays quiet, then asks: can a driver reschedule twice? Nobody had thought of it. Liza adds the rule: once, then it goes to dispatch.",
      { heading: "Design: the senior decides, the team challenges" },
      "Marco drafts design.md. The AI points out that an existing architecture decision record says every slot change goes through the booking service, never straight to the database. Bea suggests a quicker shortcut, Marco explains why it would let two drivers claim one slot, and the reason is written down. Jun writes the test cases before any code exists.",
      { heading: "Plan and build" },
      "Carla splits the work into tasks.md, each task linked to a requirement and a design section. Paolo gives the three files to his AI agent. Its first attempt writes to the slots table directly. Paolo catches it at once, not because he is clever, but because he was in the design session.",
      { heading: "Review: eleven minutes" },
      "Bea reviews the 240-line pull request in eleven minutes. She already knows what it should do: the reschedule-once test is there, no direct slot writes, nothing beyond the task. That leaves her free to spot what specs miss, an error message only in English, which she raises as a gift, not a fault.",
      "The drift between product, architecture and the developer running the AI was caught before any code was written, by people talking to each other. Review became checking, not guessing.",
      { heading: "Not a new idea" },
      "Before AI, and before Git, my computer professor reviewed our code submissions by hand. It worked because the professor set the problem and knew exactly what a correct answer should look like. Bayanihan Scrum asks the same of a team: understand how it is built first, and review gets lighter.",
      {
        callout:
          "Collaborate on the what and the why first. Then the code review is the easy part.",
      },
    ],
  },
  {
    slug: "my-name-on-my-commits",
    title: "I write my own commit messages, even with an AI",
    description:
      "Claude is honest about its work, and that keeps me honest about mine. So it asks what I did, I explain, and the commit message is mine.",
    date: "2026-11",
    tags: ["AI", "Claude Code", "Git", "Code Review", "Dev Journey"],
    body: [
      "What I like most about working with Claude is that it is honest. It tells me what it changed, what it did not check, and where it is unsure. That makes me more honest about my own work, and I like being held to that.",
      "So I do not let it write my commit messages. I would rather it ask me: what did you do, and why? I explain in my own words, and that becomes the message.",
      "Explaining it is the review. If I cannot say what a change does, I have not understood it, and it does not get committed.",
      { heading: "No co-authored-by line" },
      "Because I reviewed the code and wrote the message, there is no `Co-authored-by` line on my commits. A small skill keeps it off and makes the agent stop and ask before anything is committed.",
      {
        callout:
          "The AI can write the code. I still read it, understand it and explain it. That is the part I sign.",
      },
    ],
  },
  {
    slug: "shopify-app-vercel-and-hmac",
    title: "What surprised me about building a Shopify app",
    description:
      "Leading a Shopify app build taught me something odd: you do not control the deploy, and Shopify signs every request before it reaches you.",
    date: "2026-11",
    tags: ["Shopify", "Vercel", "Webhooks", "Security", "Dev Journey"],
    body: [
      "I joined a small team as tech lead to build a Shopify app, in Java and JavaScript, with security as the main requirement. I had worked on Shopify storefronts before, but building an app that lives inside someone else's platform is a different job, and the interesting part was not the code.",
      "A Shopify app is not a website merchants visit. It sits behind the merchant's store, and Shopify decides when to talk to it. That one sentence shapes the whole architecture.",
      { heading: "You do not control the deploy" },
      "The app deploys to Vercel. That sounds unremarkable until you notice what it means: the platform decides how your code is built, where it runs, and how long a request is allowed to take. There is no box to log into and no process to restart.",
      "Coming from Laravel on Linux servers, that took adjusting. You stop asking how do I configure the server, and start asking what does the platform promise me. Everything you would normally solve with a long-running process has to be solved some other way.",
      { heading: "Shopify sits in the middle" },
      "Requests do not arrive from a browser. They arrive from Shopify, which proxies them through to your app and signs them on the way with an HMAC-SHA256 signature, computed using your app's own secret.",
      "Your job on every single request is to recompute that signature and compare it. If it does not match, you drop the request. It is a few lines of code and it is essentially the whole security model: the signature is the only thing proving the request came from Shopify and not from someone who guessed your URL.",
      "Verify it before you do anything else, including before you parse the body. That ordering catches people out.",
      { heading: "What I took from it" },
      "You own neither end: Shopify in front, Vercel underneath, your app in the gap. The work is less about what you would prefer to build and more about reading two sets of promises carefully and designing for them.",
      {
        callout:
          "The interesting constraint was not what I could build. It was how little of the path my code actually sits on.",
      },
    ],
  },
  {
    slug: "three-ai-skill-sets-to-install",
    title: "Three AI skill sets worth installing",
    description:
      "Three open-source skill sets for AI coding agents, with links: Ponytail, Superpowers and Anthropic's own skills repository.",
    date: "2026-07",
    tags: ["AI", "Agent Skills", "Claude Code", "Open Source", "Dev Journey"],
    body: [
      "A skill is a folder with a `SKILL.md` file: plain instructions an AI coding agent loads when a task calls for them. There is no model training involved. You can open the file and read exactly what it tells the agent to do.",
      "There are thousands of them now. These are three sets I would point a teammate to first, each with a link to its source.",
      { heading: "1. Ponytail" },
      "[Ponytail](https://github.com/DietrichGebert/ponytail) makes the agent work like a lazy senior developer: understand the problem, find the smallest correct change, and stop. It does not cut validation, error handling, security or accessibility.",
      "It also comes with a review command and an audit command, and three levels: lite, full and ultra. In Claude Code it installs as a plugin:",
      {
        label: "Claude Code",
        code: "/plugin marketplace add DietrichGebert/ponytail\n/plugin install ponytail@ponytail",
      },
      { heading: "2. Superpowers" },
      "[Superpowers](https://github.com/obra/superpowers) is a set of skills about process. It pushes the agent to brainstorm and plan before writing code, to work test-first, and to debug in a methodical way instead of guessing.",
      "Where Ponytail is about writing less, Superpowers is about working in the right order. The install steps are in its README.",
      { heading: "3. Anthropic's skills repository" },
      "[anthropics/skills](https://github.com/anthropics/skills) is the official collection from Anthropic. It covers document work (Word, PDF, PowerPoint and Excel files) and includes a skill for writing your own skills.",
      "It is also the best place to learn the format. Read two or three of its `SKILL.md` files and you will know how to write one for your own team.",
      { heading: "Read before you install" },
      "A skill is a set of instructions your agent will follow, with access to your code and your terminal. Treat it like any other dependency: install from the original repository, not a copy, and read the files first.",
      {
        callout:
          "Start with one. A skill that changes how the agent works on every task is easier to judge when it is the only thing you changed.",
      },
    ],
  },
  {
    slug: "env-files-in-spring-boot",
    title: "Using .env files in Java Spring Boot",
    description:
      "You can use .env files in Spring Boot with the spring-dotenv library: a small dependency that brings a familiar workflow from other ecosystems.",
    date: "2025-12",
    tags: [
      "Java",
      "Spring Boot",
      "DotEnv",
      "Backend Development",
      "Software Engineering",
      "Dev Journey",
    ],
    body: [
      "December realization: You can actually use `.env` files in Java Spring Boot. 👀",
      "Coming from other development ecosystems, I've gotten used to having a `.env` file where I can keep environment variables like:",
      {
        label: ".env",
        code: "DATABASE_URL\nDATABASE_USERNAME\nDATABASE_PASSWORD\nAPI_BASE_URL",
      },
      "So naturally, when working with Spring Boot, I initially thought `application.properties` or `application.yml` was the only way to manage these configurations.",
      "Turns out, there's another option.",
      "Spring Boot doesn't natively load `.env` files like some other frameworks do. But with an additional library like `spring-dotenv`, you can bring that familiar `.env` workflow into your Spring Boot application.",
      "Essentially, you can have a `.env` file locally, keep your credentials and environment-specific values there, and access them through Spring's Environment and configuration binding mechanisms.",
      "One small dependency, but a pretty convenient development experience.",
      "And that's what makes this interesting: Java and Spring Boot already have a powerful externalized configuration system. Sometimes, we just overlook the libraries that extend it to support familiar workflows from other ecosystems.",
      {
        callout:
          "The takeaway? Not every useful feature needs to be built into the framework itself. Sometimes, the community has already built the missing piece.",
      },
      "Another small but useful discovery before the year ends. 🎄",
    ],
  },
  {
    slug: "django-bug-tracker-instead-of-jira",
    title: "Trying an open-source Django bug tracker instead of Jira",
    description:
      "Our 10-person team fit Jira's free limit but did not want to be tied to it. We tried an open-source Python tracker with Docker. Here is how it went.",
    date: "2025-09",
    tags: [
      "Django",
      "Docker",
      "Python",
      "Bug Tracker",
      "Jira",
      "Open Source",
      "Dev Journey",
    ],
    body: [
      "Our tickets lived in Jira, so Jira is what we used. We are a small team: 7 developers and 3 QA. That is exactly 10 users, which fits Jira's 10-user limit, but only just. One more person and we would be paying, and by then every ticket we had would be sitting in a tool we could not easily leave.",
      "We did not want to get tied to it. So I went looking, and learned something I should have known already: there are open-source bug trackers written in Python that you can host yourself, instead of using or paying for Jira.",
      "Think [Taiga](https://github.com/kaleidos-ventures/taiga-back), or lighter options like [GlitchTip](https://gitlab.com/glitchtip/glitchtip-backend) and [django-helpdesk](https://github.com/django-helpdesk/django-helpdesk). They are Django apps.",
      { heading: "Why self-host a ticket system at all?" },
      "It is a fair question. A ticket system is a small line item, and it can simply be covered as part of the development costs.",
      "But this is a freelance setup, and in a freelance setup every cost that can be reduced is important. A subscription that grows with each person you add is exactly the kind of cost worth removing before it starts.",
      "And a small yay on top: these trackers are written in Python, a favorite language of mine. If something needs changing, I can read the code and change it.",
      { heading: "A bit old, and that was my worry" },
      "Some of these projects are a bit old, and an older Django app is not fun to install straight onto a current Linux machine.",
      "Modern distros block global `pip` installs with an `externally-managed-environment` error, and the system Python is often newer than the one the project expects. The database adapter wants system C libraries that need root to install. Then the app and Postgres have to find each other on ports that something else may already be using.",
      "That is an afternoon of setup before you have even seen a login screen, which is a lot to spend on a tool you only want to try.",
      { heading: "We tried it with Docker" },
      "Docker made it easy to try. The container carries the Python version, the libraries and the database the project wants, so its age stops mattering to the host. Nothing gets installed on the machine itself.",
      "We did not have to write the Docker setup ourselves either. Taiga publishes one, [taiga-docker](https://github.com/taigaio/taiga-docker/), and that is what we tried. It ran. There were some gotchas along the way, but nothing that stopped us from getting it up and clicking around.",
      { heading: "Where we ended up" },
      "The bigger problem is not the setup, and it is not Taiga, which is still maintained. It is our own history. All of our previous tasks are in Jira, and that history is going to be hard to let go.",
      "My thought on this is that we will switch back to tracking issues with GitHub Projects and issues. It is free, which answers the cost question, and it sits right next to the code.",
      {
        callout:
          "Trying an open-source alternative cost us very little, thanks to Docker. The hard part of changing a ticket system is not installing the new one. It is leaving your task history behind.",
      },
    ],
  },
];

/** @param {string} date "YYYY-MM" or "YYYY-MM-DD" @returns {string} e.g. "December 2025" */
export function formatDate(date) {
  const [y, m, d] = date.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, d || 1)).toLocaleDateString("en-US", {
    ...(d ? { day: "numeric" } : {}),
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}
