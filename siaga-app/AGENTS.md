This is an Expo/React Native mobile application. Prioritize mobile-first patterns, performance, and cross-platform compatibility.

## Project: Siaga

Offline-first emergency map for residents of Bandung: warga (resident) and petugas lapangan (field officer) in one app. The team writes casual Indonesian; reply in the same language.

### Read before writing code, in this order
1. `docs/CONTEXT.md`: status, sample data, decisions, known pitfalls, open questions, log.
2. `docs/DESIGN_SYSTEM.md`: the only source for colors, type, icons, spacing, and components.
3. `docs/ARCHITECTURE.md`: stack, data formats, routes. Items marked (?) are undecided: ask, do not pick.
4. `docs/PRD.md`: features W-01..W-10, P-01..P-06, A-01..A-08.
5. `SETUP.md`: how to run, plus the one-time first coding steps in §3. **`src/` is still the Expo template until those are done.**

The design file `Siaga.figcraft` is not in this repo. If you need a screen you cannot see, ask for the file or an export. Do not guess the layout.

### Session protocol
- **Start:** read `docs/CONTEXT.md`, then `git log --oneline -10` and `git status --short`.
- **After every meaningful change:** add one line to `docs/CONTEXT.md` §9 (`- <date>: <what and why>. <how it was verified>`) and update §3 and §8 when status changes.
- **Decisions** that change direction go to §5 with the reason. Open questions go to §8.
- **Handing over mid-task:** leave a `Handoff` block under §9, and remove it once done.
- **Git:** commit or push only when asked.

### Rules
- **Verified data only.** Official points and announcements render only after the Ed25519 check passes, in dev too.
- **Private keys** never go into code, commits, logs, React state, URLs, or a server. Never ask for a passphrase in chat.
- **Family messages** live in their own store and can never create a map pin or an official announcement.
- **Bandung only.** A GPS fix outside the service area snaps to the city centre and the UI says so.
- **No login, PIN, or password.** The officer role comes from a signed certificate valid for 7 days.
- **Tokens** come from `src/constants/theme.ts` only. No raw hex or font sizes in components.
- **Style:** Barlow and Barlow Condensed, Phosphor icons (`fill`), no emoji, orange for one primary button per screen, crimson for danger only. Never white text on orange.
- **Components:** anything used twice becomes one component with variants as props, named as in the design system.
- **Layers:** UI never touches storage or crypto directly; go through `src/features/` and `src/data/`.
- **Honest UI:** features that do not work yet read "Segera hadir", never made-up numbers.
- **Touch targets** at least 44 x 44. Status is never shown by color alone.
- **Sigap** is the sibling project this one grew from. Do not copy its code, tokens, or keys without the owner's approval.

### Project skills
`docs/skills/figcraft-to-expo/SKILL.md`: use it for every screen built from the design. (`figcraft-to-next` is for the admin web app, which does not exist yet.)

### Code graph (optional)
If `graphify` is installed, query before opening source files: `graphify query "<question>"`, `graphify affected "<symbol>"`. After changing code: `graphify update .`

## Expo has changed — do not trust your training data

Expo ships breaking changes every SDK release. APIs you remember are likely renamed, moved, or removed. Before writing any code that touches an Expo SDK, Expo Services, or React Native API:

1. Run `npx @expo/agent-cli docs:search <query>`.
2. If the CLI can't find docs for this SDK, use the major version of `expo` in `package.json` to fetch `https://docs.expo.dev/versions/v<major>.0.0/`.
3. For anything else, fetch https://docs.expo.dev/llms.txt — an index of all Expo docs with corrections to common LLM misconceptions. Follow its links to the specific page you need; never answer from memory.

## Navigation & Routing

- Use **Expo Router** for all navigation. Routes live in `src/app/` — every file there is a screen, `_layout.tsx` files define navigators. Keep non-route code (components, hooks, utils) outside `src/app/`.
- Import `Link`, `router`, and `useLocalSearchParams` from `expo-router`.
- Docs: https://docs.expo.dev/router/introduction.md

## Expo Services

- Use Expo Build (`eas build`, formerly EAS Build) to build and sign the app in the cloud without local Xcode or Android Studio.
- Use Expo Submit (`eas submit`, formerly EAS Submit) to submit builds to the app stores.
- Use Expo Update (`eas update`, formerly EAS Update) to ship over-the-air updates.

Run EAS CLI as `bunx eas-cli <command>` in Bun projects or `npx eas-cli@latest <command>` otherwise. Use that form wherever the docs show `eas <command>`.
Docs: https://docs.expo.dev/eas/index.md

## Rules

- If `ios/` and `android/` directories do not exist, they are generated (Continuous Native Generation). Never create or edit them by hand — configure native behavior in `app.json` and config plugins.
- Expo Go only includes its bundled native modules. After adding a library, run `npx @expo/agent-cli status` to learn whether the app is compatible with Expo Go or needs a development build.
- Install packages with `npx @expo/agent-cli install <package>`, never with npm, yarn, pnpm, or bun add. It resolves SDK-compatible versions.
- Before you declare a task done, run `npx @expo/agent-cli typecheck` and `npx @expo/agent-cli lint`.
- Prefer recommended Expo modules over third-party libraries, and check your available skills before adding dependencies.

<!-- BEGIN EXPO AGENT CLI MANAGED BLOCK -->
<!-- Generated by `npx @expo/agent-cli agents:setup`. Everything inside the markers is overwritten on the next run. -->

## Commands

For the operations listed below, use `@expo/agent-cli` in place of the equivalent commands elsewhere in this file or in loaded skills. Use `bunx` instead of `npx` when `bun.lock` is present.

- `npx @expo/agent-cli status` — the SDK version, the native directories, whether Expo Go can run the app, and suggested next steps
- `npx @expo/agent-cli install <pkg>` — install a package at the version this SDK wants, and report what it changes natively. `install --fix` repairs incompatible versions.
- `npx @expo/agent-cli dev --ios` (or `--android` or `--web`) — get the app onto a device: it prints the plan, then runs it, and builds only when the project needs a build. Add `--plan` to print the steps without running them.
- If Metro is running when you add a platform-specific file (such as `*.web.ts`) or add, edit, or remove Metro config, run `npx @expo/agent-cli dev:stop` and repeat the original dev or start command before checking the app.
- `npx @expo/agent-cli smoke --ios` (or `--android`) — the gate before you are done: the dev server bundles, the app is up, and nothing threw. It also saves a screenshot of the app and prints its path; open it to check what the screen shows.

For everything else, run `npx @expo/agent-cli help workflow`: the other commands in order, the exit codes, and the `--json` contract. `npx @expo/agent-cli help <command>` gives the options and examples of one command.

## Expo docs

- `npx @expo/agent-cli docs:search <query>` detects the project’s SDK, downloads missing docs, and returns ranked matches with local file paths and line numbers.
- `npx @expo/agent-cli docs:sync` downloads or refreshes the docs without a search.

Both commands print the docs root and the selected SDK’s API reference directory. Skip other SDKs under `versions/`. Prefer local files over web requests. For `https://docs.expo.dev/<path>.md`, open `<path>.md` under the docs root.

## Devices

Each worktree gets its own device: `dev` and `smoke` create or reuse a simulator or emulator bound to this worktree, and `navigate` and the `runtime:*` commands use that device. Agents in parallel worktrees do not share one.
Run `npx @expo/agent-cli dev --ios` (or `--android`) before `navigate`, `runtime:reload` or `runtime:stop`, or they refuse with `NO_BOUND_DEVICE` and name the command. Never boot, shut down or delete a simulator named `agent-cli …` yourself, and never kill an emulator instance started with `-read-only`; it may be bound to another worktree.

## Expo skills

For work on Expo apps or Expo Services, start with the `expo-overview` skill. If unavailable, ask the user whether to run `npx @expo/agent-cli agents:setup` to install Expo skills for their user account. Then read any relevant package skills listed below.

<!-- BEGIN EXPO PACKAGE SKILLS -->

## Package skills

No package skills are available.

Run `npx @expo/agent-cli skills:sync` after changing dependencies to refresh this index. Run `npx @expo/agent-cli skills:list` to see available package skills.

<!-- END EXPO PACKAGE SKILLS -->

Commands end with a `Suggested next:` section — suggested follow-up commands, not required steps. Run one only when it serves your current goal.

## Feedback

If an Expo tool, skill, or doc leaves you guessing, forces a workaround, or gives incorrect guidance, offer to send feedback with `npx @expo/agent-cli feedback`.

Never include secrets or personal data. Show the user the message and get their consent before sending. If they decline, do not ask again this session.

<!-- END EXPO AGENT CLI MANAGED BLOCK -->
