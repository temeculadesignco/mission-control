// src/app/page.tsx
export default function Home() {
  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100">
      <div className="flex min-h-screen">
        {/* Sidebar */}
        <aside className="w-64 border-r border-white/10 bg-zinc-950/60 p-4">
          <div className="mb-6">
            <div className="text-sm text-zinc-400">Temecula Interior Design</div>
            <div className="text-lg font-semibold tracking-tight">Mission Control</div>
          </div>

          <nav className="space-y-1 text-sm">
            {[
              "Office",
              "Tasks",
              "Approvals",
              "Content",
              "Agents",
              "Clients",
              "Projects",
              "Vendors",
              "Calendar",
              "Settings",
            ].map((item) => (
              <button
                key={item}
                className="w-full rounded-lg px-3 py-2 text-left text-zinc-300 hover:bg-white/5 hover:text-white"
              >
                {item}
              </button>
            ))}
          </nav>

          <div className="mt-8 rounded-xl border border-white/10 bg-white/5 p-3">
            <div className="text-xs text-zinc-400">Status</div>
            <div className="mt-1 flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-emerald-400" />
              <span className="text-sm">Ready</span>
            </div>
            <div className="mt-2 text-xs text-zinc-400">
              Next: connect OpenClaw + n8n + Notion
            </div>
          </div>
        </aside>

        {/* Main */}
        <main className="flex-1 p-6">
          {/* Top bar */}
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h1 className="text-2xl font-semibold tracking-tight">The Office</h1>
              <p className="text-sm text-zinc-400">
                Command center for ops, sales, content, and automation.
              </p>
            </div>

            <div className="flex items-center gap-2">
              <button className="rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-sm hover:bg-white/10">
                + New Task
              </button>
              <button className="rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-sm hover:bg-white/10">
                + New Approval
              </button>
              <button className="rounded-lg border border-white/10 bg-emerald-500/15 px-3 py-2 text-sm text-emerald-200 hover:bg-emerald-500/25">
                Run Morning Brief
              </button>
            </div>
          </div>

          {/* Dashboard grid */}
          <div className="grid gap-4 lg:grid-cols-3">
            {/* Left: Quick actions */}
            <section className="lg:col-span-2 space-y-4">
              <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                <div className="mb-3 flex items-center justify-between">
                  <h2 className="text-sm font-semibold text-zinc-200">Quick Controls</h2>
                  <span className="text-xs text-zinc-400">v0.1</span>
                </div>

                <div className="flex flex-wrap gap-2">
                  {[
                    "Ping Agents",
                    "Generate Quote Draft",
                    "Send Yelp Follow-up",
                    "Build Design Board",
                    "Post Content Draft",
                    "Check Pipelines",
                  ].map((label) => (
                    <button
                      key={label}
                      className="rounded-full border border-white/10 bg-zinc-950/40 px-3 py-2 text-xs text-zinc-200 hover:bg-white/10"
                    >
                      {label}
                    </button>
                  ))}
                </div>

                <div className="mt-4 text-xs text-zinc-400">
                  This is the shell. Next we’ll wire these buttons to API routes that call OpenClaw/n8n.
                </div>
              </div>

              <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                <h2 className="text-sm font-semibold text-zinc-200">Today’s Focus</h2>
                <ul className="mt-3 space-y-2 text-sm text-zinc-300">
                  <li className="flex items-center justify-between rounded-lg bg-black/20 px-3 py-2">
                    <span>1) Capture leads → auto follow-up (Yelp → Email/SMS)</span>
                    <span className="text-xs text-zinc-500">Priority</span>
                  </li>
                  <li className="flex items-center justify-between rounded-lg bg-black/20 px-3 py-2">
                    <span>2) Estimate pipeline → Stripe link → Notion update</span>
                    <span className="text-xs text-zinc-500">Revenue</span>
                  </li>
                  <li className="flex items-center justify-between rounded-lg bg-black/20 px-3 py-2">
                    <span>3) Content approvals queue (post only when approved)</span>
                    <span className="text-xs text-zinc-500">Brand</span>
                  </li>
                </ul>
              </div>
            </section>

            {/* Right: Activity */}
            <section className="space-y-4">
              <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                <h2 className="text-sm font-semibold text-zinc-200">Live Activity</h2>
                <div className="mt-3 space-y-3 text-sm text-zinc-300">
                  <div className="rounded-lg bg-black/20 px-3 py-2">
                    <div className="text-xs text-zinc-500">Last hour</div>
                    <div>Waiting: connect OpenClaw gateway URL</div>
                  </div>
                  <div className="rounded-lg bg-black/20 px-3 py-2">
                    <div className="text-xs text-zinc-500">Approvals</div>
                    <div>0 items pending</div>
                  </div>
                  <div className="rounded-lg bg-black/20 px-3 py-2">
                    <div className="text-xs text-zinc-500">Leads</div>
                    <div>0 new leads synced</div>
                  </div>
                </div>
              </div>

              <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                <h2 className="text-sm font-semibold text-zinc-200">Next Wiring</h2>
                <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm text-zinc-300">
                  <li>Create `/api/brief` endpoint</li>
                  <li>Hook button → call endpoint</li>
                  <li>Endpoint → OpenClaw or n8n webhook</li>
                </ol>
              </div>
            </section>
          </div>
        </main>
      </div>
    </div>
  );
}
