# Sunshine Daycare

A daycare management platform with three parts: a mobile app for teachers and parents, a web dashboard for admins, and a shared backend API.

> **SAIT team project (Fall 2025).** This repository is a cleaned copy of the team repo
> [HuongNguyen0828/sunshine2](https://github.com/HuongNguyen0828/sunshine2), kept here as part of my portfolio.
> It is not solo work. The full commit history and every contributor are in the original repository.

## What I built (Dongjeen Han)

About 190 commits and 12 merged pull requests in the original repo, mostly on the mobile app and its API:

- **Teacher mobile app:** teacher dashboard, the activity entry form (with photo upload), the daily reports tab and the per-child report screen.
- **Parent mobile app:** parent dashboard and the reports tab where parents read their child's daily reports.
- **Shared mobile screens:** sign-in and register screens, and the teacher and parent tab layouts (messages, calendar, more).
- **Daily report and entries API:** Express controllers and services the mobile app calls to create and read activity entries and daily reports, plus the mobile hooks that call them.
- **Push notifications:** device registration for push notifications (expo-notifications).

**Architecture:** Expo mobile app (teachers, parents) and Next.js admin dashboard → Express API → Firebase Auth + Firestore.

## Tech stack

| Part | Stack |
| --- | --- |
| `mobile/` | Expo (React Native 0.81), TypeScript, Firebase Auth |
| `web-admin/` | Next.js 15, TypeScript, Tailwind, Convex |
| `backend/` | Node.js, Express 5, Firebase Admin, Firestore |
| `shared/` | Shared TypeScript types and helpers |

## Running it locally

You need your own Firebase project. No keys are included in this repository.

1. Backend: copy `backend/.env.example` to `backend/.env`, fill in your Firebase service account, then `cd backend && npm install && npm run dev`.
2. Web admin: copy `web-admin/.env.local.example` to `web-admin/.env.local`, then `cd web-admin && npm install && npm run dev`.
3. Mobile: copy `mobile/.envExample` to `mobile/.env`, add your own `google-services.json` for Android, then `cd mobile && npm install && npx expo start`.

`docker-compose.yml` starts the backend and web admin together.

## What changed from the original

- Removed Firebase config files (`google-services.json`), the Android debug keystore, editor files and personal notes.
- Replaced a real email address in `backend/scripts/add-admin.ts` with a placeholder.
- Started a fresh git history so that earlier config values are not carried over.
- Web-admin API routes (teachers, classes, children, parents, locations, schedules, users) now require an admin account, not just any signed-in user.
- Rate-limited the public sign-up check endpoints, stopped logging decoded ID tokens, and turned off request/response body logging in production.
- The web-admin design bypass flag now defaults to off and is ignored in production builds.
- Fixed the mobile TypeScript errors (a leftover practice file, an unused permissions import, a wrong shared-types path, a stale field name) so `npm run typecheck` passes.
- Removed unused code that called a backend route that does not exist.
- Completed the `.env` example files and added a CI workflow that builds the backend and web admin and type-checks the mobile app.

---

## 한국어 요약

SAIT 팀 프로젝트로 만든 어린이집 관리 앱입니다 (교사·학부모용 Expo 모바일 앱, 관리자용 Next.js 대시보드, Express + Firebase 백엔드).
원본은 [HuongNguyen0828/sunshine2](https://github.com/HuongNguyen0828/sunshine2)이고, 이 저장소는 키와 개인정보를 뺀 포트폴리오용 사본입니다.
제가 맡은 부분은 교사·학부모 모바일 앱(대시보드, 활동 기록, 일일 리포트), 리포트·활동 기록 API, 푸시 알림 등록이며, 원본 저장소에 커밋 약 190개, 병합된 PR 12개가 있습니다.
