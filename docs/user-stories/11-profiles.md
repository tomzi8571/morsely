# US-11: Profiles

**Type:** New feature

## Description
As a parent, I want to add my family as profiles on one device so that everyone has their own progress.

### Solution
- **Storage** (`src/profiles/profileStorage.js`): all learner data (`exerciseStatus`, `completedLessons`, `lessonStars`, `exerciseStatistics`, `lessonAttempts`) is stored as `profile:<id>:<key>`. The profile list and the active profile are stored under `profiles` (versioned). All access goes through a storage backend (`setStorageBackend`), so a sync system can be added later without touching the hooks.
- **Migration:** on first start the existing progress is moved to a first profile, "Player 1". The theme stays a device setting.
- **State:** `useProfiles` (add, rename, switch, delete; the last profile can't be deleted). `App` remounts the learner state with the active profile id as a key, so switching always reloads that profile's data and returns to its overview.
- **Bottom bar:** home on the left, the active profile's avatar on the right. It opens a drop-up listing all profiles (avatar and name; click to switch) with the settings icon in its top right corner.
- **Overview header:** shows the active profile's avatar and name instead of "Morsely".
- **Settings page** (`SettingsPage`): header "Morsely" and "Settings" (both centered), then Profiles (list with active marker, rename, delete, "Add profile" with name and avatar), Themes (dropdown), Version and About ("Morsely © <year> Thomas Zillinger. All rights reserved."). It replaces the old settings drop-down menu (`SettingsMenu`, `ThemeMenu`, `HeaderMenu` were removed; the theme is handled by `useTheme`).

## Acceptance criteria
- Profiles can be added, renamed, deleted and switched; each has its own progress, stars, streak/high score, statistics and current lesson.
- Existing progress is kept and belongs to the first profile.
- The bottom bar shows the active avatar; its drop-up switches profiles and opens the settings page.
- The overview header shows the active profile's avatar and name.
