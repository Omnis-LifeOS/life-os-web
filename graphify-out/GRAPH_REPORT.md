# Graph Report - lifeos-web  (2026-12-27)

## Corpus Check
- 25 files · ~4,396 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 5 file(s) not represented in the graph (top: (none) 2, .example 1, .ico 1)

## Summary
- 158 nodes · 230 edges · 12 communities (10 shown, 2 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `8d14a9e9`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- package.json
- components.json
- login-form.tsx
- compilerOptions
- dependencies
- layout.tsx
- scripts
- supabase/README.md
- allowBuilds
- README.md
- AGENTS.md
- next

## God Nodes (most connected - your core abstractions)
1. `compilerOptions` - 16 edges
2. `next` - 10 edges
3. `LoginForm()` - 9 edges
4. `scripts` - 9 edges
5. `Button()` - 8 edges
6. `cn` - 7 edges
7. `react` - 7 edges
8. `aliases` - 6 edges
9. `tailwind` - 6 edges
10. `lucide-react` - 6 edges

## Surprising Connections (you probably didn't know these)
- `SignOutButton()` --calls--> `Button()`  [EXTRACTED]
  src/app/sign-out-button.tsx → src/components/ui/button.tsx
- `LoginForm()` --calls--> `Button()`  [EXTRACTED]
  src/app/login/login-form.tsx → src/components/ui/button.tsx
- `LoginForm()` --calls--> `Checkbox()`  [EXTRACTED]
  src/app/login/login-form.tsx → src/components/ui/checkbox.tsx
- `LoginForm()` --calls--> `Input()`  [EXTRACTED]
  src/app/login/login-form.tsx → src/components/ui/input.tsx
- `LoginForm()` --calls--> `Label()`  [EXTRACTED]
  src/app/login/login-form.tsx → src/components/ui/label.tsx

## Import Cycles
- None detected.

## Communities (12 total, 2 thin omitted)

### Community 0 - "package.json"
Cohesion: 0.11
Nodes (24): eslintConfig, devDependencies, eslint@^10, eslint-config-next@16.5.3, supabase@^3.8.0, tailwindcss@4.3.3, @tailwindcss/turbopack@4.3.3, @types/node@^20 (+16 more)

### Community 1 - "components.json"
Cohesion: 0.09
Nodes (21): aliases, components, hooks, lib, ui, utils, iconLibrary, menuAccent (+13 more)

### Community 2 - "login-form.tsx"
Cohesion: 0.15
Nodes (18): @base-ui/react@^1.10.0, cn@^0.5.2, lucide-react@^1.96.0, @base-ui/react, cn, lucide-react, react, LoginForm() (+10 more)

### Community 3 - "compilerOptions"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 4 - "dependencies"
Cohesion: 0.12
Nodes (16): dependencies, class-variance-authority@^0.7.1, next@16.5.3, @omnis/core@link:../lifeos-mobile/packages/core, react@19.3.1, react-dom@19.3.1, shadcn@^4.24.1, @supabase/ssr@^0.12.7 (+8 more)

### Community 5 - "layout.tsx"
Cohesion: 0.33
Nodes (3): metadata, mono, sans

### Community 6 - "scripts"
Cohesion: 0.22
Nodes (9): scripts, build, db:reset, db:start, db:stop, dev, lint, start (+1 more)

### Community 8 - "allowBuilds"
Cohesion: 0.50
Nodes (3): allowBuilds, sharp, unrs-resolver

### Community 9 - "README.md"
Cohesion: 0.50
Nodes (3): Deploy on Vercel, Getting Started, Learn More

### Community 11 - "next"
Cohesion: 0.19
Nodes (10): nextConfig, next, @supabase/ssr, Account(), Page(), SignOutButton(), supabaseKey, supabaseUrl (+2 more)

## Knowledge Gaps
- **2 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `next` to `package.json`, `login-form.tsx`, `dependencies`, `layout.tsx`?**
  _High betweenness centrality (0.132) - this node is a cross-community bridge._
- **Should `package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.1076923076923077 - nodes in this community are weakly interconnected._
- **Why does `scripts` connect `scripts` to `package.json`?**
  _High betweenness centrality (0.064) - this node is a cross-community bridge._
- **Should `components.json` be split into smaller, more focused modules?**
  _Cohesion score 0.09090909090909091 - nodes in this community are weakly interconnected._
- **Why does `dependencies` connect `dependencies` to `package.json`, `login-form.tsx`?**
  _High betweenness centrality (0.046) - this node is a cross-community bridge._
- **Should `login-form.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.1455026455026455 - nodes in this community are weakly interconnected._
- **Should `compilerOptions` be split into smaller, more focused modules?**
  _Cohesion score 0.10526315789473684 - nodes in this community are weakly interconnected._