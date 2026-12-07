# Using this fork for our own films

This fork is a starting point for making short films with code-rendered visual styles. Keep upstream's library intact: treat `styles/` as reference material, and put personal adaptations in a separate style folder rather than silently changing a library style.

## A practical workflow

1. **Start from this fork.** Clone `https://github.com/mjima8354-sys/lemo-opuscar`, enter the repository, and follow the upstream README's clone-based workflow. The README's marketplace commands install Lemomo's upstream plugin; they do not install this fork's changes.
2. **Choose a style for the subject.** Browse `styles/README.md`, then read that style's `STYLE.md`. For a sourced current-affairs explainer, compare `news-package` (a structured bulletin with one fact per screen) with `caption-news` (captions-first social video with source documents on screen). Use the one whose evidence and format suit the story; neither style replaces fact-checking.
3. **Make the story ours.** Write an original treatment and script for our topic. Keep dates, sources, attribution and uncertainty visible; use invented graphics as illustrations, not as evidence of real events. Follow the selected style's `AGENTS.md` / `DIRECTOR.md` workflow and its demo only for reusable techniques.
4. **Customize without altering the library.** To retain a personal variation, follow `MY-STYLES.md` and create it in `~/lemo-my-styles/`. For a new style, use `styles/_template/` as a structural reference, define its visual rules, then test it with an original short demo before adopting it.
5. **Render and review.** Follow `TECHNIQUE.md` and the selected style's build instructions. Review the rendered frames, narration/subtitles, sources, credits, and output locally before sharing. Keep project outputs in the repo's ignored `films/` folder unless a different destination is deliberately chosen.

## Keep the fork maintainable

- Keep personal scripts, story material and finished films out of upstream library folders; `films/` is intended for user films and is ignored by Git.
- Record local workflow notes in this file. When syncing upstream, review changes before merging rather than replacing the fork wholesale.
- The repository has mixed licensing: code is MIT; most Markdown guides and style prompts are CC BY-NC 4.0, with a stated additional permission to adapt them for making films and include adapted material in a film's project files. That permission is not general permission to redistribute the docs or adapted docs. Check `LICENSE`, `REUSE.toml`, each demo's `CREDITS`, and third-party asset terms before reuse or commercial distribution. Films made with the library are yours, but third-party materials retain their own terms.

This is a usage guide, not a claim that the fork has been installed or that any film has been rendered.
