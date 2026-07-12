---
title: 'The Git Workflow That Keeps My Projects Clean'
excerpt: 'After breaking production twice with messy commits, I built a Git workflow that keeps my codebase clean, my history readable, and my teammates happy.'
author: 'Satyam Singh'
publishedAt: '2026-05-27T10:00:00Z'
category: 'Tools'
tags: ['git', 'workflow', 'version control', 'best practices']
featuredImage: '/airo-assets/images/blog/git-workflow'
seoTitle: 'Git Workflow Guide: Keep Your Codebase Clean'
seoDescription: 'A practical Git workflow using feature branches, conventional commits, and pull requests — the habits that separate junior from senior developers.'
published: true
---

# The Git Workflow That Keeps My Projects Clean

I used to treat Git like a save button. Commit everything, push to main, repeat. Then I joined an open-source project and saw what a real Git history looks like — and I was embarrassed by my own.

Here's the workflow I've adopted since then.

## The Core Principle: Never Commit Directly to Main

`main` (or `master`) is sacred. It should always contain working, deployable code. All development happens on branches.

```bash
# Start every feature from a fresh branch
git checkout main
git pull origin main
git checkout -b feature/user-authentication
```

Branch naming conventions I use:
- `feature/` — new functionality
- `fix/` — bug fixes
- `chore/` — maintenance, dependency updates
- `docs/` — documentation changes

## Write Commits That Actually Mean Something

Bad commit messages are a gift to your future self — a terrible gift.

```bash
# Bad
git commit -m "fix"
git commit -m "changes"
git commit -m "wip"

# Good
git commit -m "fix: resolve null pointer in user auth middleware"
git commit -m "feat: add JWT refresh token rotation"
git commit -m "chore: upgrade React to v19"
```

I follow the **Conventional Commits** spec. The format is:

```
<type>(<scope>): <description>

[optional body]

[optional footer]
```

**Types:**
- `feat` — new feature
- `fix` — bug fix
- `docs` — documentation
- `style` — formatting (no logic change)
- `refactor` — code restructure (no feature/fix)
- `test` — adding tests
- `chore` — build process, dependencies

This isn't just aesthetic. Tools like `semantic-release` can automatically generate changelogs and version numbers from conventional commits.

## Keep Commits Small and Atomic

Each commit should represent one logical change. If you can't describe it in a single sentence without using "and", it should be two commits.

```bash
# Stage specific files or hunks
git add src/auth/middleware.ts
git add -p  # Interactive staging — pick specific lines
```

Interactive staging (`git add -p`) is underused. It lets you commit part of a file's changes, keeping unrelated work separate.

## The Pull Request Workflow

Before merging any branch:

1. **Rebase onto main** — keep history linear
2. **Squash if needed** — clean up WIP commits before review
3. **Write a clear PR description** — what changed, why, how to test

```bash
# Rebase your branch onto the latest main
git fetch origin
git rebase origin/main

# If you have messy WIP commits, squash them
git rebase -i HEAD~5  # Interactive rebase of last 5 commits
```

In the interactive rebase, mark commits as `squash` (or `s`) to fold them into the previous commit. You'll get to write a clean final commit message.

## Useful Git Commands I Use Daily

```bash
# See what changed in the last commit
git show

# Undo the last commit but keep the changes staged
git reset --soft HEAD~1

# Temporarily save uncommitted work
git stash
git stash pop

# Find which commit introduced a bug (binary search)
git bisect start
git bisect bad          # Current commit is broken
git bisect good v1.0    # This tag was working

# See a visual branch graph
git log --oneline --graph --all
```

## Setting Up a .gitignore Properly

Never commit secrets, build artifacts, or editor files. My standard `.gitignore` for Node.js projects:

```
# Dependencies
node_modules/

# Build output
dist/
build/
.next/

# Environment variables (NEVER commit these)
.env
.env.local
.env.production

# Editor
.vscode/
.idea/
*.swp

# OS
.DS_Store
Thumbs.db

# Logs
*.log
npm-debug.log*
```

If you accidentally committed a secret, don't just delete it — it's still in your Git history. Use `git filter-branch` or BFG Repo Cleaner to purge it, then rotate the secret immediately.

## The Habit That Changed Everything

**Commit often, push often.** Small, frequent commits are easier to review, easier to revert, and easier to understand six months later.

A good commit history is documentation. When someone (including future you) asks "why was this change made?", a well-written commit message answers that question instantly.

Git mastery is one of those skills that quietly separates junior developers from senior ones. It's not glamorous, but it matters every single day.
