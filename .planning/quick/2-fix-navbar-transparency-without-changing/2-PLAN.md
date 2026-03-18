---
quick_task: 2
slug: fix-navbar-transparency-without-changing
description: fix navbar transparency without changing color
date: 2026-03-16
type: quick
---

# Quick Task 2: Fix Navbar Transparency Without Changing Color

## Objective
Fix the transparent navbar issue while keeping the exact same indigo color (#1a3a52).

## Context
User reports navbar still appears transparent after previous fix. Need to ensure solid background without changing the color value.

## Tasks

### Task 1: Add explicit opacity and isolation to Header
**Files:** src/components/Header.tsx
**Action:**
- Add `bg-opacity-100` to ensure full opacity
- Add `isolate` to create proper stacking context
- Ensure no conflicting transparency from parent elements

**Verify:** 
- Header renders with solid background
- No transparency visible
- Color remains #1a3a52 (indigo)

**Done:** Navbar displays solid background without transparency, color unchanged

## Notes
- Keep exact same color: #1a3a52
- Focus on opacity/stacking context fix
- Quick fix - single file change
