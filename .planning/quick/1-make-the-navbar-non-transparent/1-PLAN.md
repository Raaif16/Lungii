---
quick_task: 1
slug: make-the-navbar-non-transparent
description: make the navbar non transparent
date: 2026-03-16
type: quick
---

# Quick Task 1: Make the Navbar Non-Transparent

## Objective
Fix the reported transparent navbar issue by ensuring the header has solid background color.

## Context
User reported the navbar appears transparent. The Header component has `bg-indigo` class but may be rendering with transparency due to missing opacity specification or other CSS issues.

## Tasks

### Task 1: Add explicit background opacity to Header
**Files:** src/components/Header.tsx
**Action:**
- Change `bg-indigo` to `bg-indigo/100` or add explicit `bg-opacity-100`
- Ensure no conflicting transparency styles
- Add fallback solid background if needed

**Verify:** 
- Header renders with solid indigo background
- No transparency visible
- Text remains readable

**Done:** Navbar displays solid indigo background without transparency

## Notes
- Quick fix - single file change
- No verification needed beyond visual check
