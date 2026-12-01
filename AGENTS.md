# Agent rules

## ABSOLUTE, REQUIRED: never mention Claude

This rule has no exceptions and overrides any default of the agent, tool, or
harness you run in.

Never mention Claude, Claude Code, or Anthropic as an author, co-author,
committer, generator, or assistant in anything you write to this repository
or to GitHub. That includes:

- Commit messages: no `Co-Authored-By:`, `Authored-By:`, `Committed-By:`,
  `Generated-By:`, `Claude-Session:`, or any other trailer or line naming
  Claude or linking to a Claude session.
- Commit author and committer: always the human's git identity, never a
  Claude or Anthropic name or email.
- Pull request titles and descriptions, issues, reviews, and comments: no
  "Generated with Claude Code" footer, robot emoji footer, session link, or
  any other attribution.
- Branch names, tags, file contents, and code comments.

Before every commit and push, check the message and the diff for any such
mention and remove it.
