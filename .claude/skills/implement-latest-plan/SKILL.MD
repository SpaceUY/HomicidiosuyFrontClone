---
name: implement-latest-plan
description: Find the most recent numbered plan in .cursor/plans and instruct the coding agent to implement it.
---

# Implement Latest Plan Skill

## Goal

Automatically select the **latest architecture plan** in `.cursor/plans/` (based on a numeric filename prefix) and output a clear instruction for Claude Code (or an equivalent coding agent) to implement that plan following the project’s `development-flow.mdc`.

## Naming convention (assumed)

- Plan files **must** follow this pattern:

  - `NNN_<slug>.md`
  - Examples:
    - `001_homicidios-dashboard-ui-clone.md`
    - `002_homicidios-backend-integration.md`

- `NNN`:
  - Zero‑padded integer (`001`, `002`, `003`, …).
  - The **highest** `NNN` is considered the **newest plan**.

This convention is documented in `.cursor/rules/development-flow.mdc` and should be treated as the single source of truth.

## Operating constraints

- **Read‑only**:
  - Do not modify any files when running this skill.
  - Only read directory contents and file names under `.cursor/plans/`.
- **Safety**:
  - If no valid plan files are found, fail gracefully with a clear message and next steps for the user.

## Execution steps

1. **Locate plan files**
   - List files under `.cursor/plans/` (using the available tools in this environment, e.g. `Glob`, `Read`, or an equivalent).
   - Filter files that match the pattern: `^\d+_.*\.md$`.

2. **Extract and sort by numeric prefix**
   - For each matching filename:
     - Extract the numeric prefix `NNN` before the first `_`.
     - Parse it as an integer.
   - Ignore files where `NNN` cannot be parsed as a valid integer.
   - Sort the remaining files by this integer in **descending** order.

3. **Select the latest plan**
   - Pick the file with the **highest** numeric prefix.
   - Example result: `003_homicidios-backend-integration.md`.

4. **Output implementation instruction**

   - If a latest plan was found, output a short, explicit instruction for the coding agent, for example:

     > Implement the latest plan found in `.cursor/plans/003_homicidios-backend-integration.md` following the phases described in `.cursor/rules/development-flow.mdc` (especially phases 2–5: Implementation, Supervision, Polishing, Validation).

   - Include:
     - The **exact plan filename**.
     - A reminder to respect the `development-flow.mdc` sequence (Plan → Implementation → Supervision → Polishing → Validation).

5. **Handle error cases**

   - If **no** plan files match the naming convention:
     - Output a clear message, e.g.:

       > No numbered plan files were found in `.cursor/plans/` using the `NNN_<slug>.md` convention.  
       > Please create a plan first (phase 1 in `development-flow.mdc`) and save it with a numeric prefix such as `001_new-feature.md`.

   - If multiple files exist but none have a valid numeric prefix:
     - Treat it the same as “no valid plan”, and suggest renaming existing plans to follow the convention.

## Usage notes

- Intended usage pattern:

  1. The user (or another agent) creates/updates a plan in `.cursor/plans/` with a new numeric prefix.
  2. The user invokes this skill (`implement-latest-plan`).
  3. This skill selects the newest plan and returns a single, concrete instruction that can be passed to Claude Code to perform the actual implementation.

- This skill **does not** do any implementation by itself; it only **selects the right plan and formulates the instruction**.