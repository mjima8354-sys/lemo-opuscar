# Lemo Film Studio

A local, script-first project creator for this fork. Requires Node.js 20+; no additional packages are needed.

From the repository root run `npm run studio` and open http://127.0.0.1:4173. Keep the terminal open. The server binds only to localhost. Override the port with `PORT=4300 npm run studio` (PowerShell: `$env:PORT=4300; npm run studio`).

Enter a title, paste a script, choose among all styles indexed in `styles/README.md` or leave the recommendation option, select target duration and film language, and add optional direction. The studio creates a unique folder under `films/` with `SCRIPT.md`, `STUDIO-BRIEF.md`, and `README.md`; if a title is already used, it adds a number. Copy the generated prompt into Claude Code or another coding agent that follows `AGENTS.md` to continue production and rendering.

The studio only scaffolds projects: it does not launch an agent, install rendering dependencies, generate assets or voice, or render a video. It does not modify `styles/`. Scripts and notes are saved as plain text in the local `films/` directory (git-ignored); do not enter secrets or private text you do not want stored there. Review facts, sources, credits, and licenses before sharing.
