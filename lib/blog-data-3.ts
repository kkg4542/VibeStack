import { BlogPost } from "./blog-types";

/**
 * Batch 3 — search-intent comparison, review & product-status posts.
 * These target bottom-of-funnel queries ("X vs Y", "is X worth it", "what
 * happened to X") and link internally to /tool/[slug] and /best/[category]
 * pages to pass authority and surface affiliate links. Content is kept factual
 * and current for mid-2026 — no fabricated benchmarks or unreleased model
 * version numbers.
 *
 * discontinued-ai-tools-2026 is the status post: every claim in it is tied to a
 * vendor announcement and its publication date. When a directory entry is
 * retired, add its story there rather than letting the redirect be the only
 * record of what happened.
 */
export const postsBatch3: BlogPost[] = [
  {
    slug: "cursor-vs-github-copilot",
    title: "Cursor vs GitHub Copilot: Which Wins 2026?",
    excerpt:
      "Cursor rebuilt the editor around AI; Copilot added AI to the editor you already use. We compare agents, autocomplete, and price to help you choose in 2026.",
    date: "Jul 18, 2026",
    updated: "Sep 18, 2026",
    author: "David Kim",
    category: "Comparison",
    readTime: "8 min read",
    image: "/images/blog/cursor-vs-vscode.png",
    tags: ["Cursor", "GitHub Copilot", "AI Coding"],
    content: `
      <p>If you're picking one AI coding tool in 2026, the decision usually comes down to two names: <a href="/tool/cursor">Cursor</a> and <a href="/tool/github-copilot">GitHub Copilot</a>. Both are excellent, both have improved dramatically over the past year, and both now plug into the newest frontier models. But they're built on different philosophies, and that difference is what should drive your choice.</p>

      <h2>The core difference</h2>
      <p><strong>GitHub Copilot</strong> is an assistant that lives inside the editor you already use — VS Code, Visual Studio, JetBrains IDEs, Neovim, Xcode and more. <strong>Cursor</strong> is a full editor (a fork of VS Code) built around AI from the ground up. One adapts to your setup; the other asks you to adopt a new home. Almost every other difference flows from that single decision.</p>

      <h2>Autocomplete</h2>
      <p>Copilot's inline suggestions are fast and reliable, and they've gotten sharper with every model update. Cursor's "Tab" goes further — it predicts multi-line edits and your next <em>refactor</em>, not just the next token, because it indexes your whole repository for context. Rename a variable and Cursor will often suggest the matching change three functions down before you even scroll there. It's a small thing that compounds into real speed across a long session.</p>
      <p><strong>Edge:</strong> Cursor, if you value codebase-aware prediction over raw editor compatibility.</p>

      <h2>Agentic editing</h2>
      <p>This is where the gap is widest. Cursor's multi-file agent — running on the Composer 2.5 agent architecture in the Cursor 3.11 release (July 2026) — can take an instruction like "rename this component and update every import," apply the changes across the repo, run terminal commands, and verify the result compiles. Cursor 3.11 also added a side chat panel, searchable agent transcripts, and a Cursor for iOS public beta, so you can review or kick off agent runs from your phone. Copilot has a capable agent mode too, and its GitHub-native flow — turning an issue into a pull request — is genuinely strong. But Cursor's agent is tighter and more central to the moment-to-moment workflow.</p>

      <h2>Models under the hood</h2>
      <p>Both tools are model-agnostic and let you choose, and the frontier keeps moving underneath them. OpenAI's current flagship is <strong>GPT-6 Astra</strong> (announced September 3, 2026), which OpenAI calls "the world's most intelligent and aligned model" and describes as state of the art on software engineering, computer use, and browsing; the earlier <strong>GPT-5.6</strong> family — Sol, Terra, and Luna — is still around and still good. Anthropic fields <strong>Claude Sonnet 5</strong> plus the frontier tiers above it, <strong>Claude Opus 5</strong> and <strong>Claude Fable 5.1</strong>, and xAI is now on <strong>Grok 4.6</strong>, which xAI says builds on Grok 4.5 "with a particular focus on long-running agents and more ambitious interactive and visual work." Grok's Cursor connection is worth knowing: Grok 4.5 was co-trained on real Cursor usage data and Cursor added first-class support for it in the 3.11 release — a sign of how tightly the editor and model worlds are now intertwined. Exactly which models sit in each picker changes release to release, so check the list in the app rather than a blog post. Copilot exposes a similar picker, so on raw model quality the two are close. The difference is how each tool <em>uses</em> those models around your code.</p>

      <h2>IDE coverage & teams</h2>
      <p>Copilot wins on reach. It works across many editors and has mature enterprise controls — SSO, audit logs, policy management — plus deep integration with the GitHub platform your team may already run on. If your org is standardized on JetBrains, has strict procurement requirements, or wants AI review baked into pull requests, Copilot is the safer institutional choice.</p>

      <h2>Pricing & feature comparison</h2>
      <p>Both have free tiers to try first, and their paid ladders differ: Cursor sells new customers Plus at $8/mo (Cursor's own models only) and Premium at $30/mo (needed for Claude and GPT models, billed at API list price on top), while Copilot Pro is $10/user/mo and Pro+ is $39. Here's a quick side-by-side — and our <a href="/compare/cursor-vs-github-copilot">Cursor vs GitHub Copilot comparison page</a> keeps the full spec, pricing, and feature data up to date:</p>
      <table>
        <thead>
          <tr><th>Feature</th><th>Cursor</th><th>GitHub Copilot</th></tr>
        </thead>
        <tbody>
          <tr><td>Type</td><td>AI-first editor (VS Code fork)</td><td>Extension for existing editors</td></tr>
          <tr><td>Autocomplete</td><td>Multi-line, repo-aware "Tab"</td><td>Fast inline suggestions</td></tr>
          <tr><td>Agent</td><td>Composer 2.5, multi-file, runs terminal</td><td>Agent mode, GitHub-native (issue &rarr; PR)</td></tr>
          <tr><td>Editor coverage</td><td>Its own editor + iOS public beta</td><td>VS Code, JetBrains, Neovim, Xcode, more</td></tr>
          <tr><td>Model choice</td><td>Frontier models from OpenAI, Anthropic and xAI (Grok added in 3.11)</td><td>Frontier models from OpenAI, Anthropic, Google and more</td></tr>
          <tr><td>Free tier</td><td>Yes</td><td>Yes</td></tr>
          <tr><td>Individual price</td><td>Plus $8/mo, Premium $30/mo, Super $100/mo, Ultra $200/mo</td><td>Pro $10/user/mo, Pro+ $39, Max $100</td></tr>
          <tr><td>Best for</td><td>Maximum agentic power</td><td>AI inside your current setup</td></tr>
        </tbody>
      </table>

      <h2>Privacy &amp; code security</h2>
      <p>For professional work this matters as much as raw capability. Both tools offer modes where your code isn't used to train models, and both have business tiers with stronger guarantees. GitHub Copilot's enterprise plans layer on organization-wide policy controls, content exclusions that keep sensitive files out of context, and audit logging — the kind of paperwork a security review will ask for. Cursor offers a privacy mode that keeps your code from being stored or trained on, which covers most solo and small-team needs. If you're in a regulated industry, Copilot's compliance surface is the more battle-tested; for everyone else, both are safe defaults.</p>

      <h2>Speed and reliability in daily use</h2>
      <p>On a normal day, the thing you feel most isn't a benchmark — it's latency and how often the tool gets in your way. Copilot's inline completions are consistently quick and rarely intrusive, which is part of why it's so widely adopted across teams. Cursor asks a bit more of you (there's a real learning curve to its agent, panels, and settings), but once the flow clicks, the payoff is bigger edits per prompt. A useful mental model: Copilot optimizes for staying out of the way, while Cursor optimizes for doing more work when you invite it in. Neither is objectively "faster" — they're fast at different things.</p>

      <h2>So which should you pick?</h2>
      <ul>
        <li><strong>Choose <a href="/tool/cursor">Cursor</a></strong> if you want the most powerful agentic, codebase-aware experience and don't mind switching editors. It's the natural pick for solo builders and vibe coders who want the agent to do the heavy lifting.</li>
        <li><strong>Choose <a href="/tool/github-copilot">GitHub Copilot</a></strong> if you want AI inside your current editor with broad coverage, enterprise controls, and tight GitHub integration. It's the safer choice for larger teams and regulated environments.</li>
      </ul>
      <p>The honest test: install both free tiers, push the same real task — say, adding a feature that touches three files — through each, and keep the one whose flow clicks for you. For most independent developers building fast in 2026, that ends up being Cursor; for teams living inside GitHub, it's Copilot.</p>
      <p>Still deciding? See our full ranking of the <a href="/best/coding">best AI coding tools</a> for more options like <a href="/tool/aider">Aider</a> and <a href="/tool/devin-ai">Devin</a>. Two names you'll still see in older roundups have moved: Codeium's Windsurf editor now ships as Devin Desktop, which Cognition calls the new name for Windsurf, and Supermaven was acquired by Cursor's maker and folded into Cursor Tab before being sunset in November 2025. Our <a href="/blog/cursor-vs-windsurf">Cursor vs Windsurf</a> comparison covers that editor as it stood before the rebrand. If the editor is only one piece of what you're assembling, our guide to the <a href="/blog/best-ai-tools-for-vibe-coding">best AI tools for vibe coding</a> covers the rest of the stack.</p>
    `,
    faq: [
      {
        q: "Is Cursor better than GitHub Copilot?",
        a: "Neither is objectively better — they optimize for different things. Cursor is a full AI-first editor whose Composer 2.5 agent can edit across many files, run terminal commands, and verify the result, which makes it the stronger pick for agentic, codebase-wide work. Copilot is an assistant inside the editor you already use, with broad IDE coverage and mature enterprise controls. Solo builders and vibe coders usually land on Cursor; teams living inside GitHub usually land on Copilot.",
      },
      {
        q: "Which is cheaper, Cursor or GitHub Copilot?",
        a: "Copilot Pro is $10/user/mo, with Pro+ at $39 and Max at $100. Cursor sells new customers Plus at $8/mo, which covers Cursor's own models only, and Premium at $30/mo, which you need for Claude and GPT models; those are billed at API list price, separate from the plan. Both also have free tiers, so you can run a real task through each before paying anything. Cursor's Pro ($20) and Pro+ ($60) are legacy plans no longer sold to new customers, so older comparisons quoting them are out of date, and on either tool your effective cost depends on which models you use.",
      },
      {
        q: "Do I have to switch editors to use Cursor?",
        a: "Yes — Cursor is its own editor rather than an extension. The switch is mild, though: it's a fork of VS Code, so your extensions, themes, keybindings, and settings come across and the interface is the one you already know. Copilot is the option if you want to stay in JetBrains, Neovim, Xcode, or Visual Studio.",
      },
      {
        q: "Do Cursor and Copilot use the same AI models?",
        a: "Largely, yes. Both are model-agnostic and expose a picker covering the current frontier — OpenAI's GPT-6 Astra and GPT-5.6 generations, Anthropic's Claude Sonnet 5, Claude Opus 5 and Claude Fable 5.1, and more. The exact list changes release to release, so check the picker in the app. Cursor additionally added xAI's Grok as a first-class option in its 3.11 release; Grok 4.5 was co-trained on real Cursor usage data, and xAI has since shipped Grok 4.6. On raw model quality the two are close; the difference is how each tool uses those models around your code.",
      },
      {
        q: "Which one is better for teams and enterprises?",
        a: "GitHub Copilot. It has mature enterprise controls — SSO, audit logs, policy management, and content exclusions that keep sensitive files out of context — plus native integration with the GitHub platform your team probably already runs on, including turning an issue into a pull request. Cursor offers a privacy mode that keeps your code from being stored or trained on, which covers most solo and small-team needs.",
      },
      {
        q: "Which is better for vibe coding?",
        a: "Cursor, for most people. Vibe coding means describing what you want and letting the agent implement it, and Cursor's agent is tighter and more central to the moment-to-moment workflow, with repo-aware Tab prediction that stages the edit you were about to make. Copilot's agent mode is capable, but Copilot is designed to stay out of your way rather than to do large chunks of the work when invited in.",
      },
    ],
  },
  {
    slug: "chatgpt-vs-claude",
    title: "ChatGPT vs Claude: Which AI Wins in 2026?",
    excerpt:
      "ChatGPT (GPT-6 Astra) and Claude (Sonnet 5, Opus 5) are the top AI assistants of 2026, but they win at different things. A breakdown by task and price.",
    date: "Jul 18, 2026",
    updated: "Sep 18, 2026",
    author: "David Kim",
    category: "Comparison",
    readTime: "8 min read",
    image: "/images/blog/gpt5-vs-claude5.png",
    tags: ["ChatGPT", "Claude", "AI Assistant"],
    content: `
      <p><a href="/tool/chatgpt">ChatGPT</a> and <a href="/tool/claude">Claude</a> are the assistants most people reach for first. Both are excellent generalists, and in 2026 both are backed by brand-new frontier models. The right pick depends on what you do most — so let's start with what actually shipped this year, then match it to your work.</p>

      <h2>The 2026 lineup</h2>
      <p>Both labs moved fast, so a refresher helps. ChatGPT is now led by OpenAI's <strong>GPT-6 Astra</strong>, announced on September 3, 2026 and billed by OpenAI as "the world's most intelligent and aligned model" — state of the art, in OpenAI's own framing, on computer use, browsing, software engineering, cybersecurity, science, and professional work. It went to a limited set of organizations first, then across ChatGPT Plus, Pro, Business and Enterprise, plus the OpenAI API, Microsoft Azure, and AWS Bedrock. The previous <strong>GPT-5.6</strong> family is still available: released in July 2026 in three variants — <strong>Sol</strong> (that generation's flagship, with an "ultra" mode that delegates subtasks to smaller models), <strong>Terra</strong> (the balanced default), and <strong>Luna</strong> (tuned for speed). Claude, meanwhile, is led by <strong>Claude Opus 5</strong> — the tier Anthropic tells you to start with for most workloads — with <strong>Claude Fable 5.1</strong> above it as the escalation tier for demanding reasoning and long-horizon agentic work, <strong>Claude Sonnet 5</strong> (released June 2026) as the fast, capable default, and <strong>Claude Haiku 4.5</strong> as the fastest tier. Anthropic's previous generation, Opus 4.8 and earlier, is still available for those who want it.</p>

      <h2>Writing &amp; long documents</h2>
      <p>Claude has a long-standing reputation for natural, controlled prose and remains a favorite for long-form writing, editing, and working with big documents thanks to its large context window. Sonnet 5 keeps that everyday polish, and Fable 5.1 pushes it further on nuance and instruction-following. If you paste in a full report or a long thread and ask for a careful, faithful rewrite, Claude tends to hold the thread better.</p>

      <h2>Ecosystem &amp; everyday tasks</h2>
      <p>ChatGPT has the broadest ecosystem — custom GPTs, a huge app and plugin surface, image generation, voice, and deep integrations. Alongside GPT-5.6, OpenAI also launched <strong>ChatGPT Work</strong>, an enterprise-focused workspace built for business use. For "do a bit of everything in one place," ChatGPT is still hard to beat.</p>

      <h2>Coding</h2>
      <p>Both are strong coding partners. OpenAI positions <strong>GPT-6 Astra</strong> as state of the art on software engineering, and reports it scoring 64.6% against Claude Fable 5.1's 52.6% on Terminal-Bench Science 0.1 at an estimated API cost roughly 31% lower — a vendor-run comparison, so treat it as a starting point rather than a verdict. The older GPT-5.6 Sol is still a capable coding model: OpenAI has said Sol at maximum reasoning used 54% fewer output tokens than the next-highest-scoring model on the third-party Artificial Analysis Coding Agent Index — note that the comparison there is against a rival model on that index, not against OpenAI's own earlier releases. Claude Opus 5 is equally at home reviewing large diffs, explaining unfamiliar code, and reasoning across a big codebase without losing the thread. Many developers keep both open: one for quick generation, one for careful review and explanation. If you only want one, run the same real task in each and keep the winner — our <a href="/blog/gpt-5-3-codex-vs-claude-4-6">GPT-5.6 vs Claude Fable 5.1</a> comparison covers how the two families differ by design, and gives you a repeatable method for testing them on your own codebase.</p>

      <h2>Context windows &amp; memory</h2>
      <p>Both handle large inputs comfortably now, but they lean different ways. Claude's long-context handling remains a headline strength — paste in a sprawling module, a long contract, or a book chapter and it tends to keep details straight across the whole thing. ChatGPT counters with persistent memory across conversations plus its broader tool surface, so it can pull in files, browse the web, and run code as part of a single session. If your work is "reason carefully over one big document," lean Claude; if it's "juggle many tools and remember me over time," lean ChatGPT.</p>

      <h2>Voice, images &amp; multimodal</h2>
      <p>ChatGPT is the more complete multimodal product for most people: native image generation, an advanced voice mode you can talk to hands-free, and vision that reads screenshots, diagrams, and whiteboard photos well. Claude is a capable vision model too and is excellent at reasoning over images and PDFs, but ChatGPT's consumer-facing multimodal features are simply broader. If generating images or speaking to your assistant matters, ChatGPT has the edge; if you mostly work in text, it's a wash.</p>

      <h2>Tone &amp; reliability</h2>
      <p>Personality is subjective, but the patterns hold. Claude is often described as more measured and careful, with a writing voice many find more natural for long prose and less prone to filler. ChatGPT is more eager and flexible, and its willingness to just attempt a task can be either a feature or a source of over-confident answers, depending on how you prompt it. Both hallucinate far less than a year ago; both still need a human check on anything that actually matters.</p>

      <h2>Pricing</h2>
      <p>For consumers, the main paid tiers line up at $20/month: ChatGPT Plus, and Claude Pro billed monthly ($17/month billed annually). The bigger differences show up in API pricing, which matters if you're building on top of them:</p>
      <table>
        <thead>
          <tr><th></th><th>ChatGPT (OpenAI)</th><th>Claude</th></tr>
        </thead>
        <tbody>
          <tr><td>Flagship model</td><td>GPT-6 Astra</td><td>Claude Opus 5 (Fable 5.1 above it)</td></tr>
          <tr><td>Default fast model</td><td>GPT-5.6 Terra / Luna</td><td>Claude Sonnet 5</td></tr>
          <tr><td>Consumer plan</td><td>~$20/mo (Plus)</td><td>~$20/mo (Pro)</td></tr>
          <tr><td>API flagship (per 1M in/out)</td><td>$10 / $50 (GPT-6 Astra)</td><td>Opus 5: $5 / $25</td></tr>
          <tr><td>Cheapest API tier</td><td>GPT-5.6 Luna (repriced &mdash; check OpenAI)</td><td>Haiku 4.5: $1 / $5</td></tr>
          <tr><td>Enterprise</td><td>ChatGPT Work</td><td>Claude for Work / Team</td></tr>
          <tr><td>Best for</td><td>All-rounder, integrations, coding</td><td>Writing, editing, long-context reasoning</td></tr>
        </tbody>
      </table>
      <p>Note that Claude Sonnet 5's API rate is $2/$10 per million tokens — worth factoring in if you're planning a build around it. On the OpenAI side, the GPT-5.6 tiers have been repriced since launch: OpenAI announced an 80% cut to Luna and a 20% cut to Terra on July 30, 2026, and a further cut of more than 20% to Sol API and credit pricing from August 21, 2026, running for three months. Its published price table hasn't consistently reflected those changes, so check OpenAI's pricing page for the current numbers before you budget.</p>

      <h2>Research</h2>
      <p>For cited, up-to-date research specifically, a dedicated tool like <a href="/tool/perplexity">Perplexity</a> often beats both — see our <a href="/blog/chatgpt-vs-perplexity">ChatGPT vs Perplexity</a> comparison for when to use which.</p>

      <h2>Free tiers &amp; getting started</h2>
      <p>Both let you start for nothing. ChatGPT's free tier comes with usage limits and limited Codex access, and Claude's free tier includes Sonnet and Haiku (not Opus), with limited usage every five hours and every week. That makes the "which is better" question easy to settle for yourself: sign in to both, run a week of your actual tasks through each, and notice which one you instinctively reach for. Subscriptions (~$20/month) mainly buy higher limits, priority access to the flagship models, and heavier features like advanced voice or bigger context windows. Most people know their pick within a few days of real use.</p>

      <h2>Bottom line</h2>
      <ul>
        <li><strong>Claude</strong> (Sonnet 5 for everyday, Opus 5 for the hardest work, Fable 5.1 when that still isn't enough) for writing, editing, and long-context reasoning.</li>
        <li><strong>ChatGPT</strong> (GPT-6 Astra) for the widest ecosystem, integrations, and all-rounder convenience.</li>
      </ul>
      <p>Both have free tiers, so the honest answer is to try each on your real work for a week. Explore more options in our <a href="/best/assistance">best AI assistants</a> guide, or see where an assistant fits alongside an editor and app builder in the <a href="/blog/best-ai-tools-for-vibe-coding">best AI tools for vibe coding</a>.</p>
    `,
    faq: [
      {
        q: "Is ChatGPT or Claude better for coding?",
        a: "Both are strong, and many developers keep both open — one for quick generation, one for careful review. OpenAI positions GPT-6 Astra as state of the art on software engineering and reports it scoring 64.6% against Claude Fable 5.1's 52.6% on Terminal-Bench Science 0.1, at an estimated API cost roughly 31% lower — a vendor-run comparison, so treat it as a starting point. The older GPT-5.6 Sol is still capable: OpenAI has said Sol at maximum reasoning used 54% fewer output tokens than the next-highest-scoring model on the third-party Artificial Analysis Coding Agent Index, a comparison against a rival model on that index rather than against OpenAI's own earlier releases. Claude Opus 5 is equally at home reviewing large diffs, explaining unfamiliar code, and reasoning across a big codebase without losing the thread.",
      },
      {
        q: "Which is better for writing and long documents?",
        a: "Claude. It has a long-standing reputation for natural, controlled prose and handles long documents well thanks to its large context window. Sonnet 5 keeps that everyday polish and Fable 5.1 pushes further on nuance and instruction-following, so if you paste in a full report and ask for a faithful rewrite, Claude tends to hold the thread better.",
      },
      {
        q: "Which models power ChatGPT and Claude in 2026?",
        a: "ChatGPT is led by OpenAI's GPT-6 Astra, announced September 3, 2026 and described by OpenAI as its most intelligent and aligned model, rolled out across ChatGPT Plus, Pro, Business and Enterprise as well as the OpenAI API, Azure, and AWS Bedrock. The earlier GPT-5.6 family, released in July 2026, is still available: Sol (that generation's flagship, with an \"ultra\" mode that delegates subtasks to smaller models), Terra (the balanced default), and Luna (tuned for speed). Claude is led by Claude Opus 5, which Anthropic recommends as the starting point for most workloads, with Claude Fable 5.1 above it for demanding reasoning and long-horizon agentic work, Claude Sonnet 5, released June 2026, as the fast default, and Claude Haiku 4.5 as the fastest tier. The previous generation, Opus 4.8 and earlier, is still available.",
      },
      {
        q: "How much do ChatGPT and Claude cost?",
        a: "For consumers the main paid tiers are ChatGPT Plus at $20/month and Claude Pro at $20/month billed monthly ($17/month billed annually). The bigger differences are in API pricing: GPT-6 Astra runs $10/$50 per million input/output tokens, while Claude Opus 5 runs $5/$25 and Claude Sonnet 5 $2/$10. OpenAI has announced repeated price cuts to the older GPT-5.6 tiers without consistently updating its published price table, so check OpenAI's pricing page for those before you budget.",
      },
      {
        q: "Are the free tiers good enough?",
        a: "For most everyday work, yes. ChatGPT's free tier comes with usage limits and limited Codex access, and Claude's free tier includes Sonnet and Haiku (not Opus), with usage limits that reset every five hours and every week. Claude Code is not part of Claude's free plan; it starts at Pro. Subscriptions mainly buy higher limits, priority access to the flagship models, and heavier features like advanced voice or bigger context windows.",
      },
      {
        q: "Should I pay for both?",
        a: "Only if you regularly hit limits on one. A practical split is Claude for writing, editing, and long-context reasoning, and ChatGPT for integrations, multimodal work, and all-rounder convenience. Run a week of your actual tasks through each free tier first — most people know which one they instinctively reach for within a few days.",
      },
    ],
  },
  {
    slug: "elevenlabs-review",
    title: "ElevenLabs Review: Is It the Best AI Voice Generator in 2026?",
    excerpt:
      "ElevenLabs is the default for realistic AI voices and cloning — but it fails in specific, predictable places. A 2026 review covering real workflows, where the quality breaks down, how it compares to Descript, licensing for commercial use, the character math behind your bill, and when to use something else.",
    date: "Jul 18, 2026",
    updated: "Sep 16, 2026",
    author: "David Kim",
    category: "Review",
    readTime: "10 min read",
    image: "/images/blog/cursor-vs-vscode.png",
    tags: ["ElevenLabs", "AI Voice", "Audio"],
    content: `
      <p><a href="/tool/elevenlabs">ElevenLabs</a> has become the default name in AI voice generation — used by indie creators, podcasters, game studios, and large media companies alike. After putting it through real projects again in 2026, here's an honest, up-to-date review.</p>

      <h2>What it does</h2>
      <p>ElevenLabs turns text into remarkably natural speech, clones voices from short samples, dubs video into other languages while preserving the original speaker's tone, and exposes all of it through a clean API. It's the engine behind a huge share of AI voiceovers in videos, podcasts, apps, and audiobooks today, and it keeps widening the gap between "obviously synthetic" and "you'd never know."</p>

      <h2>What it does well</h2>
      <ul>
        <li><strong>Realism:</strong> The voices carry intonation, emphasis, and emotion that most competitors still can't match. On conversational scripts it routinely passes as human.</li>
        <li><strong>Voice cloning:</strong> A short, clean sample produces a usable custom voice; a longer, high-quality recording produces an excellent one.</li>
        <li><strong>Languages &amp; dubbing:</strong> Strong multilingual coverage and automatic dubbing make it a fit for global content.</li>
        <li><strong>API &amp; tooling:</strong> Easy to wire into apps and automated pipelines, with granular controls for stability, style, and pacing.</li>
        <li><strong>Studio features:</strong> Long-form projects, multi-speaker dialogue, and per-line tuning are handled in a proper editor rather than a single text box.</li>
      </ul>

      <h2>Where it falls short</h2>
      <ul>
        <li>Heavy use gets expensive as you scale character and audio volume — a real consideration for high-output channels.</li>
        <li>Very long-form narration can still need manual tuning for pacing and emphasis on tricky sentences.</li>
        <li>Precise control over a specific delivery ("pause here, land this word") sometimes takes several attempts.</li>
        <li>Voice cloning carries obvious ethical and legal responsibilities — only clone voices you have explicit rights to use.</li>
      </ul>

      <h2>Where the quality actually breaks down</h2>
      <p>"It sounds human" is true for most sentences, which makes the exceptions worth knowing — they're consistent enough that you can write around them.</p>
      <ul>
        <li><strong>Numbers, dates, and units.</strong> "2026," "$1.4M," and "10&ndash;15%" get read in whatever form the model guesses. Spelling them out ("twenty twenty-six," "one point four million dollars") is faster than re-rolling the line.</li>
        <li><strong>Acronyms and homographs.</strong> Acronyms get spelled out or pronounced as words, and it isn't always the choice you wanted; "read," "live," and "record" flip pronunciation depending on the surrounding grammar. Writing "S-Q-L" or "sequel" explicitly removes the coin flip.</li>
        <li><strong>Deliberate emphasis.</strong> If the meaning of a line depends on stressing one specific word, you'll fight for it. Restructuring the sentence so the emphasis falls naturally at the end works better than italics or capitals.</li>
        <li><strong>Emotional extremes and irony.</strong> Calm, warm, upbeat, and serious all land well. Whispering, shouting, sarcasm, and laughter are where output starts sounding synthetic again.</li>
        <li><strong>Take-to-take drift.</strong> At lower stability settings the same line read twice differs noticeably in pace and energy — fine for a single take, a real problem when you patch regenerated lines into an existing track.</li>
        <li><strong>Inherited flaws in cloned voices.</strong> A clone reproduces the room, the mic, and the speaking habits of your sample. Record in a quiet space at consistent distance and pacing, or the clone carries that reverb and mouth noise forever.</li>
      </ul>
      <p>None of these are dealbreakers. They just mean the script is part of the tool: punctuation shapes delivery more than any slider, and writing for the ear rather than the page is the single biggest quality lever you control.</p>

      <h2>A real-world workflow</h2>
      <p>For a typical explainer video, the flow looks like this: draft and tighten the script with an assistant like <a href="/tool/chatgpt">ChatGPT</a> or <a href="/tool/claude">Claude</a>, pick or clone a voice in ElevenLabs, generate the narration, then adjust the handful of lines that need it using the stability and style sliders. Export, drop it onto the timeline, and you have broadcast-usable voiceover in minutes rather than a booked studio session. For an app, you'd instead call the API at runtime and cache the audio.</p>

      <h2>Pre-rendered narration vs. real-time voice</h2>
      <p>These are two different products in practice, and mixing them up is the most common planning mistake. <strong>Pre-rendered</strong> work — video voiceover, podcasts, audiobooks, e-learning — is generated once, reviewed, and shipped as a file. You want the highest-quality model, latency is irrelevant, and every line gets a human listen.</p>
      <p><strong>Real-time</strong> work — an in-app assistant, an IVR flow, a game NPC — inverts every constraint. Latency becomes the dominant metric, so you reach for the faster, lower-latency model tier rather than the most expressive one, and nobody reviews the output before a user hears it. You need guardrails on the <em>text</em> instead: normalize numbers and dates before they hit the API, keep responses short, and cache anything repeated (menu prompts, errors, greetings) so you aren't paying to regenerate the same sentence thousands of times. If your product does both, evaluate and budget them separately.</p>

      <h2>Voice library vs. custom voices</h2>
      <p>You don't have to clone anything to get value. ElevenLabs ships a large library of ready-made voices spanning accents, ages, and styles, and for a lot of projects those are more than good enough — no sample, no setup, just pick and generate. Custom cloning is the move when you need a specific person's voice (with their permission) or a consistent brand voice across a whole series. In practice, most creators start in the library and only clone once they've outgrown it and need something distinctive.</p>

      <h2>Pricing</h2>
      <p>There's a free tier to test quality, with paid plans that scale by monthly character/audio usage. For most creators the mid plans are the sweet spot; heavy commercial users move up for more characters, faster generation, and commercial licensing. Because rates and quotas change, check the current numbers on their site before committing — but budget for usage to climb as your output grows.</p>

      <h2>The character math behind your bill</h2>
      <p>Plans are quoted in characters, but you think in minutes of finished audio, and the gap between those two units is where people misjudge their plan. The conversion is simple arithmetic: natural narration runs roughly 140&ndash;160 words per minute, and an English word averages about six characters including the space. So <strong>one minute of finished narration costs you somewhere around 900&ndash;1,000 characters</strong>.</p>
      <p>That gives you a planning rule. A 10-minute explainer is about 10,000 characters of <em>final</em> audio — then multiply for reality, because auditioning voices and regenerating the lines that miss typically pushes real consumption to 1.5&ndash;3&times; the finished length. A weekly 10-minute video is closer to 120,000&ndash;150,000 characters a month than the 40,000 its runtime suggests, and a single 8-hour audiobook is roughly half a million before one retake. Two habits keep the bill honest: audition on a short representative paragraph, not the full script, and generate long projects in sections.</p>

      <h2>Is it worth paying for?</h2>
      <p>If voice is a recurring part of your output — a weekly video series, an app feature, a catalog of audiobooks — then yes, comfortably. The time saved versus recording, and the quality gap versus cheaper synthesis, pays for the subscription quickly. If you only need voice occasionally, the free tier or a lower plan is enough, and you can scale up in the months you actually ship audio.</p>

      <h2>How it compares</h2>
      <p>Competitors have closed some of the gap on raw naturalness, and the big model labs now ship capable text-to-speech too. ElevenLabs still leads on the combination that matters for production: voice quality, cloning fidelity, language coverage, and a mature API.</p>
      <table>
        <thead>
          <tr><th></th><th>ElevenLabs</th><th>Descript</th><th>Frontier-lab TTS</th></tr>
        </thead>
        <tbody>
          <tr><td>Built around</td><td>Generating voice from text</td><td>Editing recorded audio &amp; video</td><td>Adding speech to an app</td></tr>
          <tr><td>Voice cloning</td><td>Its core strength</td><td>Available, tuned for patching your own recordings</td><td>Generally not offered</td></tr>
          <tr><td>Long-form control</td><td>Per-line tuning in a project editor</td><td>Edit the transcript, the audio follows</td><td>Prompt-level only</td></tr>
          <tr><td>Best fit</td><td>Narration you never recorded</td><td>Narration you did record</td><td>Cheap, simple, functional speech</td></tr>
        </tbody>
      </table>
      <p>The most useful comparison is against <a href="/tool/descript">Descript</a>, because the two get pitched at the same people and solve opposite problems. Descript starts from a recording: it transcribes what you said and lets you edit the audio by editing the text, with voice cloning positioned as a way to patch a flubbed line without re-recording the take. ElevenLabs starts from a blank page — there is no recording, and the voice is the output. If you narrate your own videos and want to remove filler words and fix mistakes, Descript is the better buy and ElevenLabs is redundant. If you don't want to be on the mic at all, or you need a voice in a language you don't speak, ElevenLabs is the obvious answer. Plenty of teams run both: record and edit in Descript, generate the localized versions in ElevenLabs.</p>
      <p>Against the text-to-speech offered by the big assistant labs, the trade is cost versus control. If you just need an app to read a notification aloud, general-purpose TTS is cheaper and entirely adequate. What you give up is cloning, a voice library, per-line tuning, and long-form project tooling — exactly what you need the moment voice becomes a product surface rather than a convenience.</p>
      <p>In a wider media pipeline, <a href="/tool/otter-ai">Otter</a> handles transcription, <a href="/tool/runway">Runway</a> generates the visuals (see <a href="/blog/sora-video-generation-revolution">where AI video generation stands</a>), and ElevenLabs supplies the voice track.</p>

      <h2>Licensing and commercial use</h2>
      <p>This is the part most reviews skip, and it's the part that can cost you. Two separate questions matter, and they have different answers.</p>
      <p><strong>Can you sell what you generate?</strong> Free usage generally carries attribution requirements and non-commercial limits, while paid plans grant commercial usage rights to the audio you produce. For a lot of small creators that distinction, not the character quota, is the real reason to upgrade. Read the current license on the plan you're actually on before publishing anything monetized.</p>
      <p><strong>Do you have the right to that voice?</strong> Cloning raises a rights question no vendor's terms can answer for you. Your own voice is straightforward. A colleague's or a hired narrator's needs written, specific permission covering synthetic reproduction — a standard recording release often doesn't. A public figure's voice is off the table regardless of what the tool technically permits, because right-of-publicity law sits outside the platform's terms entirely. ElevenLabs verifies identity for its higher-fidelity cloning path for exactly this reason.</p>
      <p>One more layer: distribution platforms have their own rules. Several audiobook and video platforms require disclosure when narration is synthetic. Check the destination's policy, not just the generator's.</p>

      <h2>Alternatives worth considering</h2>
      <ul>
        <li><strong>You narrate your own content and want to fix it.</strong> <a href="/tool/descript">Descript</a> — transcript-based editing beats regenerating a voice you already have.</li>
        <li><strong>You need one line of speech in an app, occasionally.</strong> General-purpose TTS from whichever assistant platform you're already paying for is cheaper and good enough.</li>
        <li><strong>Your constraint is privacy or offline operation.</strong> Open-weight speech models run locally through <a href="/tool/ollama">a local model runner</a> won't match ElevenLabs on expressiveness, but nothing leaves your machine and there's no per-character cost — the same trade-off we cover for text models in <a href="/blog/local-llm-llama4">running open models locally</a>.</li>
        <li><strong>You mainly need short social clips.</strong> An all-in-one editor like <a href="/tool/canva">Canva</a> bundles adequate TTS into the tool you're already using.</li>
      </ul>

      <h2>Who should use it</h2>
      <p>Video creators, podcasters, app developers adding voice, e-learning teams, and anyone localizing content. If realistic AI voice is core to your work, ElevenLabs is the one to beat.</p>
      <p><strong>Verdict:</strong> Still the leader in AI voice in 2026. <a href="/tool/elevenlabs">Try ElevenLabs</a> on a real script, browse other picks in our <a href="/best/other">best specialized AI tools</a> guide, or see where voice fits into a wider toolkit in the <a href="/blog/complete-vibe-coding-stack-2026">complete vibe coding stack for 2026</a>.</p>
    `,
    faq: [
      {
        q: "Is ElevenLabs worth paying for?",
        a: "If voice is a recurring part of what you ship — a weekly video series, an app feature, a catalog of audiobooks — yes, comfortably. The subscription costs less than a single studio session and the quality gap over cheaper synthesis is still obvious on conversational scripts. If you need narration only occasionally, stay on the free tier and upgrade in the months you actually publish audio.",
      },
      {
        q: "Can I use ElevenLabs audio commercially?",
        a: "Paid plans grant commercial usage rights to the audio you generate, while free usage generally carries attribution requirements and non-commercial limits. Separately, you need the rights to any voice you clone — your own is fine, someone else's requires explicit written permission covering synthetic reproduction, and public figures are off-limits regardless of what the tool allows. Check the current license terms before publishing anything monetized.",
      },
      {
        q: "How many characters does a minute of audio use?",
        a: "Roughly 900 to 1,000. Narration runs about 140 to 160 words per minute and an English word averages six characters including the space. Real consumption lands higher than your finished runtime — auditioning voices and regenerating lines that miss typically pushes it to 1.5 to 3 times the final length, so budget from that number rather than the script word count.",
      },
      {
        q: "ElevenLabs or Descript — which should I use?",
        a: "They solve opposite problems. Descript starts from a recording you made and lets you edit the audio by editing the transcript, so it wins if you narrate your own content and want to remove filler words or patch a flubbed line. ElevenLabs starts from a blank page and generates the voice itself, which is what you want if you don't record at all or need narration in a language you don't speak.",
      },
      {
        q: "Where does ElevenLabs still sound synthetic?",
        a: "In predictable places: numbers, dates, and acronyms get pronounced however the model guesses, homographs like \"read\" and \"live\" flip, and deliberate emphasis on one specific word takes several attempts. Whispering, shouting, sarcasm, and laughter are the emotional extremes where output degrades most. Spelling numbers out in the script and writing short, unambiguous sentences removes the majority of these issues.",
      },
      {
        q: "Is voice cloning accurate from a short sample?",
        a: "A short, clean sample produces a usable voice and a longer high-quality recording produces an excellent one — but a clone inherits everything about your sample, including room reverb, mic character, and mouth noise. Record in a quiet space at a consistent distance and pace, because those flaws stay in the cloned voice permanently.",
      },
    ],
  },
  {
    slug: "ai-app-builders-bolt-v0-lovable",
    title: "Build an App Without Coding: Bolt.new vs v0 vs Lovable",
    excerpt:
      "Bolt.new, v0, and Lovable all turn a prompt into a working app — but they generate different things, bill in three different currencies, and hit their ceilings at different points. A 2026 comparison with pricing, code ownership, and scenario-by-scenario picks.",
    date: "Jul 18, 2026",
    updated: "Sep 16, 2026",
    author: "David Kim",
    category: "Comparison",
    readTime: "10 min read",
    image: "/images/blog/blog_cloud_dev.png",
    tags: ["Bolt.new", "v0", "Lovable", "No-Code"],
    content: `
      <p>"Describe an app, get a working app" went from demo to daily tool in 2026. Three names lead the space: <a href="/tool/bolt-new">Bolt.new</a>, <a href="/tool/v0-by-vercel">v0 by Vercel</a>, and <a href="/tool/lovable">Lovable</a>. They overlap on the surface but solve genuinely different problems. Here's how to choose.</p>

      <h2>v0 by Vercel — UI-first</h2>
      <p><a href="/tool/v0-by-vercel">v0</a> excels at generating clean, production-ready React + Tailwind components and full screens from a prompt. Its output is idiomatic code you can copy straight into a Next.js project, which makes it the natural fit if you already live in the Vercel ecosystem or you're a developer who wants a strong starting point rather than a finished, hosted product. Iteration is conversational: describe a change, get an updated component. It also handles the fiddly design details well — spacing, hover and loading states, responsive behavior — so it saves real front-end time, not just the first rough draft.</p>
      <p>The February 2026 update changed what v0 actually is. It added Git integration and a full VS Code-style editor alongside Design Mode, turning a component generator into something closer to a build environment — you can keep a project inside v0 for longer before moving it into a real repo. Premium adds Figma imports and the v0 API, so designers with existing files aren't starting from a blank text prompt. Under the hood you choose between three model tiers (Mini, Pro, and Max), which is really a quality-versus-credit-burn dial rather than three different products.</p>

      <h2>Bolt.new — full-stack in the browser</h2>
      <p><a href="/tool/bolt-new">Bolt.new</a> spins up a full-stack app in an in-browser dev environment — frontend, backend, dependencies, and a live preview you can iterate on by prompting. It's the fastest way to go from an idea to something running without any local setup, and because you get a real project (not just a component), it's great for prototypes that need data, routes, and logic. You can install packages, run the app, and export the code when you're happy. Since everything runs in the browser, you can go from idea to a shareable, working link without installing a thing — which makes it ideal for quick experiments and demos.</p>
      <p>The technical trick behind that is WebContainers, StackBlitz's runtime that executes a real Node.js environment inside your browser tab. It's why the preview is a genuinely running app rather than a rendered mockup: you can install packages, hit an API route, and watch a real server error appear in a real terminal. It also makes Bolt framework-flexible in a way v0 isn't — anything that runs on Node is fair game, not just React and Next.js.</p>

      <h2>Lovable — product-minded building</h2>
      <p><a href="/tool/lovable">Lovable</a> leans toward non-developers building real products, with a guided flow from idea to a deployed, working app — including database and auth wired up for you. If you're a founder who wants a usable MVP without touching much code, Lovable's opinionated, product-first approach removes the most friction. You describe the product; it handles more of the plumbing. It's especially popular with founders validating an idea, where getting a real, clickable product in front of users this week beats a perfect codebase next month.</p>
      <p>Concretely, Lovable generates a React + Vite frontend with Tailwind, a Supabase backend covering Postgres, auth, and storage, and a live preview URL — usually within a couple of minutes of the first prompt. From there you iterate by chatting, by clicking directly into elements on the page, or, unusually for this category, by editing the generated source in a built-in IDE if you happen to know how. The whole project can be pushed to your own GitHub at any point, which is what separates it from the locked no-code tools it superficially resembles.</p>

      <h2>How these tools actually work</h2>
      <p>Under the hood, all three take your prompt, generate code with a frontier model, and render a live result you can react to. The differences are in what they generate and how much they hide. v0 hands you clean component code and expects you to own the project. Bolt.new generates and runs a whole project in a sandbox so you see it working immediately. Lovable generates a project too but wraps more of the infrastructure — hosting, database, auth — so a non-developer never has to touch it. Knowing this helps you predict where each will feel smooth and where it'll fight you: the more a tool abstracts away, the faster you start and the sooner you hit a ceiling if your needs get unusual.</p>

      <h2>Where each one breaks down</h2>
      <p>Every AI builder has a ceiling, and knowing roughly where it sits saves you a wasted week.</p>
      <ul>
        <li><strong>v0</strong> is opinionated about the stack. It strongly favors React, Tailwind, and the Vercel deploy path, so if your project lives in Svelte, Vue, Rails, or Django you're fighting it from the first prompt. It's also UI-first by design — it won't think about your database schema, and expecting it to is the most common way people end up disappointed.</li>
        <li><strong>Bolt.new</strong> hits two walls. The first is complexity: like every builder, its edits get less reliable as the project grows. The second is economic, and it's the one nobody sees coming — the pricing section below explains why.</li>
        <li><strong>Lovable</strong> has the most clearly defined ceiling of the three. Once a project passes roughly ten screens, or once the business logic starts cutting across features, new edits begin conflicting with earlier work — and a non-developer has no good way to recover. Lovable's own answer is honest: connect the project to GitHub and bring a developer in. That's a real solution, but it's also an admission that solo non-technical building has a limit.</li>
      </ul>
      <p>None of this makes them bad tools. It means you should choose based on where your project will be in a month, not where it is in the first hour.</p>

      <h2>Who owns the code — and how you leave</h2>
      <p>This is the question that separates 2026's AI builders from the previous no-code generation, and all three answer it well. v0 syncs to GitHub and deploys to Vercel in a click, and its output is idiomatic enough that dropping a component into an existing repo rarely needs a rewrite. Bolt gives you a normal Node project you can download and run locally. Lovable ejects to your own GitHub, and its generated code is conventional React and Vite — genuinely readable, which is uncommon for AI-generated codebases.</p>
      <p>The practical test before you commit real work to any of them: build something small, export it, and get it running on your own machine. If you can't, that's your actual lock-in, whatever the marketing page says. The related detail is who hosts you afterwards. v0's path is <a href="/tool/vercel">Vercel</a>, Lovable deploys for you through its own pipeline, and Bolt deploys too — but on the free tier those deploys carry Bolt branding and can't use a custom domain, so anything a client will see pushes you to a paid plan.</p>

      <h2>Scenario by scenario: who wins what</h2>
      <ul>
        <li><strong>A landing page or component for an existing Next.js app</strong> &rarr; v0. The output drops into your repo with minimal cleanup, which is exactly the job.</li>
        <li><strong>An internal dashboard with real data, needed this week</strong> &rarr; Bolt.new. You need routes, a backend, and something running, without touching a local environment.</li>
        <li><strong>An MVP that real users will log into</strong> &rarr; Lovable. Auth, database, and hosting arrive wired up, which is most of the work you were dreading.</li>
        <li><strong>You're a designer sitting on Figma files</strong> &rarr; v0 Premium, which imports <a href="/tool/figma">Figma</a> designs and turns them into working components.</li>
        <li><strong>You're learning to build</strong> &rarr; Bolt.new's free tier. It runs live, needs no credit card, and watching working code get generated and immediately execute is a genuinely good way to learn.</li>
        <li><strong>The project will clearly become a serious codebase</strong> &rarr; use any of them for the first twenty percent, then move into <a href="/tool/cursor">Cursor</a> or <a href="/tool/devin-ai">Devin Desktop</a> (the editor Codeium launched as Windsurf). Our <a href="/compare/cursor-vs-bolt-new">Cursor vs Bolt.new comparison</a> covers where that handoff makes sense.</li>
      </ul>
      <p>One more option worth knowing: <a href="/tool/replit">Replit</a> occupies adjacent ground with its Agent, and is the better fit if what you actually want is a full cloud IDE with hosting and a database attached rather than a prompt-first builder.</p>

      <h2>Common pitfalls</h2>
      <ul>
        <li><strong>Prompting for the whole app at once.</strong> You'll get further building one screen or flow at a time and iterating than asking for everything in a single shot.</li>
        <li><strong>Ignoring the generated code.</strong> Even on the no-code end, glancing at what's produced helps you catch wrong assumptions early, before they compound.</li>
        <li><strong>Outgrowing the tool silently.</strong> When you find yourself fighting the builder to make one specific change, that's the signal to export the code into a real editor like <a href="/tool/cursor">Cursor</a> and continue there.</li>
        <li><strong>Burning credits on rework.</strong> Each of these bills by generation or message, so vague prompts that need three redos cost real money — be specific.</li>
      </ul>

      <h2>Side-by-side comparison</h2>
      <table>
        <thead>
          <tr><th></th><th>v0</th><th>Bolt.new</th><th>Lovable</th></tr>
        </thead>
        <tbody>
          <tr><td>Best at</td><td>Polished UI components</td><td>Full-stack prototypes</td><td>Deployed product MVPs</td></tr>
          <tr><td>Output</td><td>React + Tailwind code</td><td>Full project + live preview</td><td>Hosted app + database/auth</td></tr>
          <tr><td>Audience</td><td>Developers</td><td>Developers &amp; tinkerers</td><td>Non-developers &amp; founders</td></tr>
          <tr><td>Local setup</td><td>Not required</td><td>Not required (in-browser)</td><td>Not required</td></tr>
          <tr><td>Code export</td><td>Yes (drop into codebase)</td><td>Yes</td><td>Yes, with more abstraction</td></tr>
          <tr><td>Ecosystem</td><td>Next.js / Vercel</td><td>Framework-flexible</td><td>Product-first, opinionated</td></tr>
        </tbody>
      </table>

      <h2>Pricing: three different currencies</h2>
      <p>All three have a free tier and all three meter usage — but they meter <em>different things</em>, and that, not the sticker price, is what determines your bill.</p>
      <table>
        <thead>
          <tr><th></th><th>v0</th><th>Bolt.new</th><th>Lovable</th></tr>
        </thead>
        <tbody>
          <tr><td>Billing unit</td><td>Credits</td><td>Tokens</td><td>Credits</td></tr>
          <tr><td>Free tier</td><td>7 messages/day; $5 one-time credits for new users; Design Mode, GitHub sync, deploy to Vercel</td><td>1M tokens/mo, 300K daily cap, no card required</td><td>5 build credits/day (up to 30/mo); publishing to invited people only; no code editing or download</td></tr>
          <tr><td>Entry paid plan</td><td>Plus $30/user/mo (see the pricing page); Premium is closed to new users</td><td>Pro $25/mo (starts at 10M tokens/mo, no daily limit, no branding, custom domain)</td><td>Pro from $25/mo (100 credits)</td></tr>
          <tr><td>Team plans</td><td>Business $100/user/mo</td><td>Teams ~$30/member/mo</td><td>Business from $50/mo</td></tr>
          <tr><td>What makes the bill grow</td><td>How much and how complex your generations are</td><td>How big your codebase is</td><td>How many times you iterate</td></tr>
        </tbody>
      </table>
      <p>Bolt's model is the one that catches people out. Its tokens are consumed mostly by syncing your project's file system to the model, not by the length of your prompt — so a message that changes one line in a forty-file project costs dramatically more than the same message did on day one. Budget by project size, not by how many messages you plan to send. v0's credits scale with generation complexity instead, which makes rework the expensive thing: three vague prompts that each need a redo cost more than one specific prompt that lands. Lovable's credit meter rewards exactly the same discipline for the same reason.</p>
      <p>Two footnotes worth knowing. v0's purchased credits expire after a year, so bulk-buying ahead of a project you haven't started is a bad idea. And Bolt's free deployments carry Bolt branding with no custom domain, which makes that tier excellent for learning and unusable for client work. Rates and limits in this category move constantly — treat the numbers above as the <em>shape</em> of each pricing model rather than a quote, and confirm current rates before you put a team on one.</p>

      <h2>Quick guide</h2>
      <ul>
        <li><strong>Want polished UI for an existing codebase?</strong> &rarr; v0</li>
        <li><strong>Want a full-stack prototype fast, with no setup?</strong> &rarr; Bolt.new</li>
        <li><strong>Non-developer building a real product MVP?</strong> &rarr; Lovable</li>
      </ul>
      <p>A common pattern in 2026 is to combine them: prototype in Bolt.new or generate screens in v0, then move the code into an AI editor like <a href="/tool/cursor">Cursor</a> to finish the hard parts. That's exactly the flow we lay out in <a href="/blog/build-app-in-a-weekend-ai-stack">How to Build an App in a Weekend with AI</a>.</p>
      <p>Prefer to design first? See our <a href="/best/design">best AI design tools</a> guide, which also covers <a href="/tool/framer">Framer</a> for shipping full websites from a prompt. And if you're choosing between v0 and a platform built around an existing design system, our <a href="/blog/nocode-design-v0">v0 vs Builder.io comparison</a> goes deeper on generated code quality and design-system integration.</p>
      <p>Once you've picked a builder, it's only one layer of the toolkit — the <a href="/blog/complete-vibe-coding-stack-2026">complete vibe coding stack for 2026</a> shows what goes around it, and our <a href="/best/coding">best AI coding tools</a> ranking covers the editors you'll graduate into.</p>
    `,
    faq: [
      {
        q: "Which AI app builder is best for non-developers?",
        a: "Lovable. It generates a full-stack project — React and Vite on the front end, Supabase for database, auth, and storage — and deploys it for you, so you never have to know what an API route or a schema is. Bolt.new is full-stack too but assumes you can read and steer the generated code, and v0 is a developer-focused UI tool that won't touch your backend at all.",
      },
      {
        q: "Do I own the code these tools generate?",
        a: "Yes, with all three. v0 syncs to GitHub and deploys to Vercel, Bolt gives you a normal downloadable Node project, and Lovable ejects to your own GitHub repo with conventional, readable React code. Before committing real work to any of them, build something small, export it, and confirm you can run it on your own machine — that test is the only meaningful measure of lock-in.",
      },
      {
        q: "How much do Bolt.new, v0, and Lovable cost?",
        a: "All three are free to start and then meter usage differently. v0's free tier has a 7-message daily limit plus $5 of one-time credits for new users, with Plus at $30/user/month; Bolt's free tier gives 1M tokens per month with Pro at $25/month; and Lovable's free tier gives 5 build credits a day (up to 30 a month), with Pro from $25/month. Rates in this category change often, so check current pricing before putting a team on one.",
      },
      {
        q: "Why do Bolt.new tokens run out so fast?",
        a: "Because tokens are consumed mostly by syncing your project's file system to the model, not by the length of your prompt. That means a one-line change in a large project costs far more than the same change did when the project was new. The practical takeaway is to budget by codebase size rather than message count, and to keep prototypes small.",
      },
      {
        q: "Can I build a real production app with these tools?",
        a: "You can build a real, launchable first version — plenty of shipped products started this way. What you shouldn't expect is to stay inside the builder forever. Each one gets less reliable as complexity grows, so the common 2026 pattern is to generate the first twenty percent with a builder, then export the code into an editor like Cursor and finish the hard parts there.",
      },
    ],
  },
  {
    slug: "chatgpt-vs-perplexity",
    title: "ChatGPT vs Perplexity: Which Is Better for Research?",
    excerpt:
      "Both answer questions, but only one is built for research with citations. A 2026 breakdown of Perplexity vs ChatGPT: what each is actually built for, tier-by-tier pricing, the free Comet browser, where each one fails, and how to use both together.",
    date: "Jul 18, 2026",
    updated: "Sep 18, 2026",
    author: "David Kim",
    category: "Comparison",
    readTime: "11 min read",
    image: "/images/blog/gpt5-vs-claude5.png",
    tags: ["Perplexity", "ChatGPT", "Research"],
    content: `
      <p>When you need to <em>research</em> — not just generate text — the choice between <a href="/tool/chatgpt">ChatGPT</a> and <a href="/tool/perplexity">Perplexity</a> matters more than people think. Both got substantially better in 2026, and both can browse the live web, so the real question is which one is built for the job you actually have.</p>

      <h2>Perplexity is built for answers with sources</h2>
      <p><a href="/tool/perplexity">Perplexity</a> searches the live web and returns answers with inline citations you can click and verify. For "what's the current state of X," fact-checking, or comparing sources, that transparency is the entire point — you're not asked to trust a black box, you're shown where each claim came from. Its research-focused modes go further, running multi-step searches and assembling a cited briefing on a topic. Perplexity also routes to frontier models under the hood, so answer quality has kept pace with the broader jump in model capability this year. The effect is that it feels less like a chatbot and more like a research assistant that always shows its work.</p>

      <h2>ChatGPT is built for reasoning and creation</h2>
      <p><a href="/tool/chatgpt">ChatGPT</a>, now led by OpenAI's <strong>GPT-6 Astra</strong>, can browse too, but it shines when you need to think through a problem, draft something, write code, or work across its broad ecosystem of tools, custom GPTs, and integrations. Its deep-research capability can produce a long, structured report — but its default strength is doing something <em>with</em> information, not just retrieving and citing it. Ask it to weigh trade-offs, restructure an argument, or turn findings into a plan, and it's in its element.</p>

      <h2>Side-by-side</h2>
      <table>
        <thead>
          <tr><th></th><th>Perplexity</th><th>ChatGPT (GPT-6 Astra)</th></tr>
        </thead>
        <tbody>
          <tr><td>Core strength</td><td>Cited, verifiable answers</td><td>Reasoning, drafting, building</td></tr>
          <tr><td>Citations</td><td>Inline, front and center</td><td>Available when browsing</td></tr>
          <tr><td>Live web</td><td>Always, by design</td><td>Yes, when needed</td></tr>
          <tr><td>Ecosystem</td><td>Focused search &amp; research</td><td>Custom GPTs, apps, voice, images, code</td></tr>
          <tr><td>Best for</td><td>Finding &amp; verifying facts</td><td>Doing something with them</td></tr>
          <tr><td>Consumer plan</td><td>~$20/mo (Pro)</td><td>~$20/mo (Plus)</td></tr>
        </tbody>
      </table>

      <h2>Pricing, tier by tier</h2>
      <p>Both headline at roughly $20/month, which makes them look interchangeable on price. They aren't — what you get for free and what the next step up buys are structured very differently.</p>
      <table>
        <thead>
          <tr><th>Tier</th><th>Perplexity</th><th>ChatGPT</th></tr>
        </thead>
        <tbody>
          <tr><td>Free</td><td>5 Deep Research queries + 3 Pro Searches per day</td><td>A limited fast model with tight message caps and limited Codex access; no ads (only the separate Go plan may include ads)</td></tr>
          <tr><td>~$20/mo</td><td>Pro: full Sonar family, third-party model selection, Spaces, Pages, Labs</td><td>Plus: full model suite, Deep Research, image generation, Agent Mode, Codex tools, ad-free</td></tr>
          <tr><td>Top tier</td><td>Max ($200/mo): adds Perplexity Computer, orchestrating 19 models as sub-agents</td><td>Pro, from $100/mo ($100, $200 or $500 tiers): largest context window and high Deep Research limits</td></tr>
          <tr><td>Students</td><td>Education Pro around $10/mo</td><td>&mdash;</td></tr>
          <tr><td>Teams</td><td>Enterprise Pro around $40/seat/mo; Enterprise Max around $325/seat/mo</td><td>ChatGPT Work, a separate enterprise workspace</td></tr>
        </tbody>
      </table>
      <p>The most important line in that table is the free row. Perplexity's free tier is unusually generous for what it is — a handful of genuine Deep Research runs every day is enough for a student or an occasional researcher to never pay. ChatGPT's free tier is noticeably thinner than it was a year ago: a smaller model and tighter limits. If your budget is zero and your work is research, that asymmetry decides it. The top tiers (Perplexity Max at $200/month, ChatGPT Pro from $100/month) are aimed at people running AI as a core part of daily work, and both are hard to justify otherwise; the jump from a $20 plan to either is the steepest cliff in each product.</p>

      <h2>Comet changes the free-tier math</h2>
      <p>Perplexity dropped the paywall on its <strong>Comet</strong> browser in March 2026, and it's now free on iOS, Android, Windows, and Mac. That matters more than a typical feature release, because Comet puts agentic search, page summarization, voice mode, and Deep Research directly into the browsing surface — you ask questions about the page you're already on, or hand off a multi-step web task, without opening a separate tab. Comet Plus (around $5/mo, and included with Pro and Max) adds premium publisher content on top. There's no equivalent on the ChatGPT side; OpenAI's answer to "AI while you browse" runs through the app and its integrations rather than through the browser itself. If most of your research happens while reading web pages, that's a real workflow difference, and it costs nothing to test.</p>

      <h2>A real research question, two ways</h2>
      <p>Say you ask, "What changed in AI coding tools this month?" Perplexity runs live searches, synthesizes the results, and hands you a concise answer with numbered citations you can click to confirm each claim — ideal when accuracy and provenance matter. ChatGPT, asked the same thing, can browse and answer too, but it's just as happy to reason, compare, and draft a full write-up from what it finds. Same question, different deliverable: Perplexity gives you a sourced answer; ChatGPT gives you something you can build on.</p>

      <h2>Depth: research modes</h2>
      <p>Both go beyond quick answers when you need it. Perplexity's focused and deeper research modes chain multiple searches into a structured, cited briefing, and its Spaces let you keep sources and threads organized around a topic over time. ChatGPT's deep-research capability similarly runs an extended, multi-step investigation and returns a long report. For a genuine literature-review-style task, both are strong — Perplexity leans toward transparent sourcing, ChatGPT toward polished synthesis.</p>

      <h2>Accuracy &amp; trust</h2>
      <p>Any model can be confidently wrong, which is exactly why citations matter. Perplexity's design nudges you to verify — the sources sit right there, so checking a surprising claim takes one click. ChatGPT can cite when browsing, but in its default mode you're trusting the model's memory, which is faster but easier to take at face value. The safe habit with either tool: treat the answer as a strong draft and confirm anything you'll actually act on against the linked source.</p>

      <h2>Where each one actually fails</h2>
      <p>Neither product is weak, but both have failure modes worth knowing before you rely on one.</p>
      <ul>
        <li><strong>Perplexity is only as good as what it retrieves.</strong> On niche, obscure, or very fast-moving topics it will confidently cite thin pages, SEO filler, or a forum post, and the citation formatting makes weak sourcing look authoritative. The citations are the fix and the trap at once — click through on anything surprising rather than trusting the fact that a link exists.</li>
        <li><strong>Perplexity is narrow by design.</strong> It isn't built for long creative writing, sustained coding workflows, or image generation. Asking it to do those jobs produces mediocre results, not because the underlying models are weak but because the product isn't shaped for them.</li>
        <li><strong>ChatGPT will answer from memory unless you push it.</strong> In default mode it doesn't necessarily browse, so a question about something recent can return a fluent, plausible, out-of-date answer. If currency matters, say so explicitly in the prompt — this is one of the places where how you ask genuinely changes what you get, a theme we cover in <a href="/blog/future-prompting">why prompt engineering is becoming a legacy skill</a>.</li>
        <li><strong>Both flatten disagreement.</strong> When sources conflict, a synthesized answer tends to pick a side or split the difference rather than telling you the field is contested. On anything genuinely disputed, ask directly what the counterargument is.</li>
      </ul>

      <h2>Using both together</h2>
      <p>The most productive setup isn't picking a winner — it's a two-step pipeline. Start in Perplexity: ask the research question, let it gather and cite, and keep the thread in a Space so the sources stay organized as the topic develops over days rather than minutes. Then move to ChatGPT with the cited findings in hand and do the thing you actually needed: structure the argument, draft the piece, build the model, write the code. Finally, take any claim that will carry weight in the finished work and check it against the original source Perplexity linked, because the second pass through a generative model is exactly where a small distortion creeps in.</p>
      <p>That split maps onto a broader habit worth forming with AI tools generally: use the retrieval tool for facts and the reasoning tool for judgment, and never let one do the other's job silently. If your work is code rather than prose, the same principle applies with different players — see <a href="/blog/gpt-5-3-codex-vs-claude-4-6">GPT-5.6 vs Claude Fable 5.1</a> for how the frontier models compare on production coding tasks.</p>

      <h2>When to use which</h2>
      <ul>
        <li><strong>Use Perplexity</strong> for research, current events, product comparisons, and anything where you need to see and trust the sources.</li>
        <li><strong>Use ChatGPT</strong> for drafting, brainstorming, coding, and multi-step creative or analytical work — especially when the output is the deliverable.</li>
      </ul>

      <h2>The models behind both</h2>
      <p>It's worth remembering that neither tool is a model — they're products wrapped around frontier models. ChatGPT runs on OpenAI's GPT-6 Astra, with the older GPT-5.6 family still available, while Perplexity routes your query to strong models under the hood and layers its own search and citation pipeline on top. That's why "which one has the smarter AI" is the wrong question: both have access to excellent reasoning. The real difference is the workflow each is built to serve — retrieval and verification on one side, reasoning and creation on the other. Choose the product whose job matches yours, not the one you assume has the better brain.</p>

      <h2>Everyday speed &amp; interface</h2>
      <p>For a quick factual question, Perplexity is often the faster path: you type, it searches, you get a sourced answer without wading through a page of blue links. It has become a genuine replacement for a traditional search engine for a lot of people. ChatGPT's interface is built around conversation and doing work, so for a one-off lookup it can feel like more machinery than the task needs — but the moment your question turns into a back-and-forth, that conversational surface is exactly what you want.</p>

      <h2>If you can only pick one</h2>
      <p>Be honest about your dominant task. If most of your day is finding, checking, and citing information — you're a student, analyst, journalist, or researcher — Perplexity earns its place. If most of your day is creating things from information — writing, coding, planning, designing — ChatGPT's broader toolkit wins. Neither is "smarter" in a vacuum; they're optimized for opposite ends of the same workflow, and the right answer depends entirely on which end you spend your time at.</p>

      <h2>The honest answer</h2>
      <p>Most power users keep both: Perplexity to find and verify facts, ChatGPT to reason over them and produce the final work. They're complements, not substitutes — and at ~$20/month each, plenty of professionals happily pay for both. If you can only pick one, choose based on your dominant task: constant fact-finding leans Perplexity; constant creating leans ChatGPT.</p>
      <p>Compare more options in our <a href="/best/assistance">best AI assistants</a> guide, or see <a href="/blog/chatgpt-vs-claude">ChatGPT vs Claude</a> if writing is your main use.</p>
    `,
    faq: [
      {
        q: "Is Perplexity better than ChatGPT for research?",
        a: "For finding and verifying facts, yes. Perplexity searches the live web by default and puts clickable inline citations next to every claim, so checking a surprising answer takes one click. ChatGPT is the better tool once you need to do something with those facts — structure an argument, draft the piece, write the code — because its strength is reasoning and creation rather than retrieval.",
      },
      {
        q: "Is Perplexity's free tier enough?",
        a: "For a student or occasional researcher, often yes. The free tier includes a handful of genuine Deep Research queries plus a few Pro Searches every day, which is unusually generous for the category. ChatGPT's free tier is thinner by comparison — a smaller fast model and tighter message caps — so if your budget is zero and your work is research, that asymmetry decides it.",
      },
      {
        q: "Is the Comet browser free?",
        a: "Yes. Perplexity dropped the paywall on Comet in March 2026 and it's now free on iOS, Android, Windows, and Mac. It puts agentic search, page summarization, voice mode, and Deep Research into the browsing surface itself, so you ask questions about the page you're already reading. Comet Plus, around $5/month and included with Pro and Max, adds premium publisher content.",
      },
      {
        q: "Does ChatGPT cite its sources?",
        a: "It can, when it browses — but in its default mode it often answers from the model's own knowledge without searching, which means a question about something recent can return a fluent, plausible, out-of-date answer with no sources attached. If currency or provenance matters, say so explicitly in the prompt, or use a tool where citation is the default behavior.",
      },
      {
        q: "Should I pay for both ChatGPT and Perplexity?",
        a: "Most power users do, because at roughly $20/month each the combination is cheap relative to the time saved: Perplexity to find and verify, ChatGPT to reason over the findings and produce the deliverable. If you can only pick one, choose by your dominant task — constant fact-finding leans Perplexity, constant creating leans ChatGPT.",
      },
      {
        q: "Are the top-tier plans worth it?",
        a: "Only if AI is a core part of your daily work rather than an occasional assist. The jump from a $20 plan to the top tier is the steepest cliff in either product: Perplexity's Max tier ($200/month) adds Perplexity Computer, which orchestrates many models as sub-agents, and ChatGPT Pro (from $100/month, with $100, $200 and $500 tiers) buys the largest context window and high Deep Research limits. Neither is justified by heavier casual use alone.",
      },
    ],
  },
  {
    slug: "discontinued-ai-tools-2026",
    title: "Discontinued AI Tools in 2026: What Happened, and What to Use Instead",
    excerpt:
      "Windsurf, Supermaven, Sora, Galileo AI and Gemini Code Assist's free tier all changed or ended in 2026 — and AI assistants are still describing several of them as if they hadn't. Here is what each vendor actually announced, with dates and primary sources.",
    date: "Sep 22, 2026",
    author: "David Kim",
    category: "News",
    readTime: "7 min read",
    // Drawn for this post rather than reused. The hero renders at aspect-video,
    // so this is 16:9 (1200x675) and nothing gets cropped away; the other blog
    // images are 1024x1024 and lose their top and bottom. The SVG it was
    // rendered from sits beside it, so the dates can be corrected in place.
    image: "/images/blog/discontinued-ai-tools-2026.png",
    tags: ["Windsurf", "Supermaven", "Sora", "Deprecations", "AI Tools"],
    content: `
      <p>Products in this category do not usually die loudly. They get acquired, folded into something else, renamed, or quietly moved behind a paid tier — and the internet keeps describing them the way they were.</p>
      <p>That gap is easy to observe. In spot checks during September 2026, AI-generated search summaries still described Supermaven as the engine behind Cursor's autocomplete, and still described Windsurf's Cascade agent as the current product. Both statements were accurate once. Neither is accurate now.</p>
      <p>This page is the correction. Every claim below points at the vendor's own announcement and carries the date it was published, so you can check it rather than trust it.</p>

      <h2>Supermaven — folded into Cursor's Tab</h2>
      <p>Anysphere, the company behind <a href="/tool/cursor">Cursor</a>, acquired Supermaven roughly a year before the shutdown notice. On <strong>November 21, 2025</strong>, Supermaven published a post titled "Sunsetting Supermaven" confirming the product was being discontinued and that its autocomplete capability had been integrated into Cursor's Tab feature.</p>
      <p>The detail most summaries get wrong is that this was not a clean switch-off. Existing customers were issued prorated refunds for the remaining time on their subscriptions, and the vendor said it would keep providing free autocomplete inference to existing customers for the foreseeable future — specifically naming Neovim and JetBrains users, who had no Cursor equivalent to move to. What did stop was the agent conversation feature. VS Code users were pointed at Cursor and its newer autocomplete model.</p>
      <p><strong>If you are choosing today:</strong> there is no Supermaven to sign up for. The capability lives in <a href="/tool/cursor">Cursor</a>. If you are a Neovim or JetBrains user who was relying on the standalone plugin, treat it as running on borrowed time rather than as a supported product.</p>

      <h2>Windsurf — renamed Devin Desktop</h2>
      <p>This one is a rename, not a shutdown, and the difference matters. Cognition published "Windsurf is now Devin Desktop," and its Devin Desktop page now calls it the new name for Windsurf. Windsurf users received it as a standard over-the-air update, and the announcement stated plainly that plan, pricing, extensions and other features stayed the same. The editor remains backwards-compatible with Windsurf and VS Code extensions and keybindings.</p>
      <p>What did change is the agent underneath. <strong>Cascade was replaced by Devin Local</strong>, rewritten from scratch in Rust with the same capabilities and settings, which Cognition describes as up to 30% more token efficient and which adds subagents. The legacy Cascade agent remained usable through July 1 for incremental migration. The release also made the Agent Command Center — a Kanban view over every local and cloud agent — the default surface, added Spaces for sharing context between agents, and shipped support for the Agent Client Protocol, so Codex, Claude Agent, OpenCode and in-house agents run inside the same editor.</p>
      <p><strong>If you are choosing today:</strong> both <code>windsurf.com</code> and <code>codeium.com/windsurf</code> now resolve to the Devin Desktop page. Plans and pricing carried over from Windsurf: there is still a Free plan, and Pro is $20/mo on Devin's pricing page. Our directory entry is <a href="/tool/devin-ai">Devin</a>.</p>

      <h2>Sora — the API shuts down on September 24, 2026</h2>
      <p>This is the most time-sensitive item on the page. OpenAI's help center states that <strong>the Sora web and app experiences were discontinued on April 26, 2026</strong>, and that <strong>the Sora API will be discontinued on September 24, 2026</strong>.</p>
      <p>The developer-facing side is documented separately and is unusually specific. OpenAI's deprecations page records that developers using the Videos API and the Sora 2 video generation aliases and snapshots were notified on March 24, 2026 of their removal from the API on September 24, 2026. The listed identifiers are <code>sora-2</code>, <code>sora-2-pro</code>, <code>sora-2-2025-10-06</code>, <code>sora-2-2025-12-08</code> and <code>sora-2-pro-2025-10-06</code>. There is <strong>no recommended replacement model</strong> — these are being discontinued, not migrated.</p>
      <p>If you created work in Sora, OpenAI directs you to export it from <code>sora.chatgpt.com/sunset</code>, and says data associated with your use of Sora will be permanently deleted after any final export window passes. Purchased ChatGPT or Sora credits can still be used for Codex.</p>
      <p><strong>If you are choosing today:</strong> do not build on the Sora API. For generative video and design work the directory's surviving options are collected under <a href="/best/design">the best AI design tools</a>.</p>

      <h2>Gemini Code Assist — the free individual tier ended</h2>
      <p>This one produces the most stubborn wrong answers, because Google's own marketing pages were slower to update than its documentation. Per Google's deprecation notice, <strong>Gemini Code Assist consumer accounts were deprecated on May 18, 2026 and shut down on June 18, 2026</strong>. After that date the Gemini Code Assist IDE extensions and the Gemini CLI stopped serving requests for Google AI Pro and Ultra subscribers as well as for Gemini Code Assist for individuals, and those users were directed to Antigravity.</p>
      <p>The old no-cost individual allowance, once a common recommendation for anyone wanting a free coding assistant, is historical. The product now ships in two editions, Standard and Enterprise, both managed through Google Cloud.</p>
      <p><strong>If you are choosing today:</strong> <a href="/tool/gemini-code-assist">Gemini Code Assist</a> is a paid product. If you came looking for a free assistant, compare against the free tiers that still exist in <a href="/best/coding">the best AI coding tools</a>.</p>

      <h2>Galileo AI — now Google Stitch</h2>
      <p>Galileo AI's text-to-UI product is no longer reachable under its own name: <code>usegalileo.ai</code> now resolves to <code>stitch.withgoogle.com</code>, Google's design-to-code tool. We verified this redirect directly rather than inferring it from coverage.</p>
      <p><strong>If you are choosing today:</strong> the directory entry is retired and the URL redirects to <a href="/best/design">the best AI design tools</a>.</p>

      <h2>What we changed in the directory</h2>
      <p>We do not leave dead entries up. Each of these products was removed from the listings, and every URL it previously occupied — its tool page and every head-to-head comparison it appeared in — was given a permanent redirect to the closest surviving answer, so an old link lands somewhere useful instead of on a 404.</p>
      <p>That is also why one stack disappeared. The Efficiency Stack was Supermaven plus Cursor; with Supermaven gone it would have been a list of one, so it was dropped rather than published as a stack with a single tool in it.</p>
      <p>The dates on this page are the vendors' own. Where we could only verify a redirect rather than an announcement, we say so.</p>
    `,
    faq: [
      {
        q: "Is Supermaven still available?",
        a: "No, not as a product you can sign up for. Supermaven announced on November 21, 2025 that it was being discontinued following its acquisition by Cursor's parent company, and its autocomplete was integrated into Cursor's Tab feature. Existing customers received prorated refunds, and the vendor said it would keep providing free autocomplete inference to them for the foreseeable future — notably for Neovim and JetBrains, where there is no Cursor equivalent. The agent conversation feature was discontinued outright.",
      },
      {
        q: "What happened to Windsurf?",
        a: "It was renamed. Cognition announced that Windsurf is now Devin Desktop, delivered to existing users as an over-the-air update with plan, pricing and extensions carried over (there is still a Free plan, and Pro is $20/month), and still backwards-compatible with Windsurf and VS Code extensions and keybindings. The substantive change was underneath: the Cascade agent was replaced by Devin Local, a from-scratch Rust rewrite that Cognition describes as up to 30% more token efficient, with legacy Cascade remaining usable through July 1 for migration. Both windsurf.com and codeium.com/windsurf now resolve to the Devin Desktop page.",
      },
      {
        q: "Is Sora shut down?",
        a: "The consumer product already is, and the API is about to be. OpenAI's help center states that the Sora web and app experiences were discontinued on April 26, 2026, and that the Sora API will be discontinued on September 24, 2026. OpenAI's deprecations page confirms the Videos API and the sora-2 and sora-2-pro aliases and snapshots are removed on that date, with no recommended replacement model. If you have work in Sora, OpenAI directs you to export it from sora.chatgpt.com/sunset, and says the associated data is permanently deleted after any final export window.",
      },
      {
        q: "Does Gemini Code Assist still have a free tier for individuals?",
        a: "No. Google's deprecation documentation records that Gemini Code Assist consumer accounts were deprecated on May 18, 2026 and shut down on June 18, 2026, after which the IDE extensions and the Gemini CLI stopped serving individual, Google AI Pro and Google AI Ultra users, who were directed to Antigravity. The product now ships as Standard and Enterprise editions managed through Google Cloud. Marketing pages describing a no-cost individual tier lagged behind this change, which is why the claim is still widely repeated.",
      },
      {
        q: "Why do AI assistants still describe these products as if nothing changed?",
        a: "Because a model answers from what it absorbed during training unless something forces it to check, and the sources it learned from — roundups, comparison posts, vendor marketing — are rarely revised after a product changes hands. A rename is the worst case: the old name keeps returning confident, fluent, well-structured answers about a configuration that no longer ships. The fix on the reader's side is to ask for the vendor's own announcement and its date, which is the standard this page holds itself to.",
      },
    ],
  },
];
