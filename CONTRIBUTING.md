# Contributing Guide

## Branch naming
`feat/track-{a|b|c|d}-{task-id}` — e.g. `feat/track-a-admin-auth`

## Before opening a PR
- [ ] `npm run build` passes with zero errors
- [ ] `npm run lint` passes with zero warnings
- [ ] You have tested the feature manually (curl / browser screenshot)
- [ ] No hardcoded secrets, passwords, or real data in your code
- [ ] All admin API routes check requireAdminSession()
- [ ] New DB tables include CREATE TABLE IF NOT EXISTS in a schema file

## PR description must include
- Task ID it closes (e.g. "Closes A2")
- Curl command or steps to reproduce the happy path
- Screenshot proving it works

## Questions
Open a GitHub Issue with label `question`. Do not DM.
