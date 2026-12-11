# Project rules

## 1. Use the graphify knowledge graph to understand the codebase

Whenever I ask you to write, edit, update, fix or add anything in the code:

- Start from the graphify graph in `graphify-out/`, not from browsing files and folders one by one.
  - Read `graphify-out/GRAPH_REPORT.md` first for the overall structure, main modules and how they connect.
  - Use the graphify skill's query tools to find what you need:
    - `/graphify query "<question>"` for broad context on a feature or area
    - `/graphify path "<A>" "<B>"` to see how two parts are connected
    - `/graphify explain "<node>"` to understand a specific component, function or module
- Use the graph to find the exact files that matter, then open only those files to make the change. Do not list or read directories one by one to discover the codebase.
- Fall back to a direct file search (Grep/Glob) only if the graph does not answer the question or the area is missing from it.
- Keep the graph current automatically with the graphify watcher:
  - Before making any code change, make sure `graphify watch .` is running from the project root. If it is not already running in this session, start it as a background process (it runs until stopped, so never run it in the foreground).
  - The watcher rebuilds the graph from code changes with no LLM call. It does not re-extract docs or images (`.md`, `.txt`, images), so after changing those, also run `/graphify . --update`.
  - If the watcher is not running for any reason, run `/graphify . --update` after changing code instead.

## 2. Always use the nextjs-frontend skill for frontend work

Whenever the task is related to the frontend (pages, components, layouts, styling, forms, client state, API calls from the UI, frontend tests, or anything in the `frontend/` app):

- Load and follow the `nextjs-frontend` skill before writing or changing any code.
- Follow its stack, structure and conventions, including `references/design.md` for design and styling.
- Use both rules together: graphify to find where the change belongs, nextjs-frontend for how to write it.
