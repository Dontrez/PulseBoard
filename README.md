# PulseBoard

An interactive "Social Profile" app built with React Native + Expo, demonstrating `useState`, controlled components, derived data, and parent→child data flow via props and callbacks.

## How to Run

1. Install dependencies:
   ```bash
   npm install
   ```
2. Start the Expo dev server:
   ```bash
   npx expo start
   ```
3. Press `a` to open on an Android emulator (or scan the QR code with the Expo Go app on a physical device).

## State Overview

All state lives in `App.js` (the parent component). There are four pieces of state:

| State | Type | Purpose |
|---|---|---|
| `user` | object | name, bio, avatar, email, location, jobTitle, joinDate |
| `isLiked` / `likeCount` | boolean / number | whether the current user liked the profile, and the running total |
| `isFollowing` / `followerCount` | boolean / number | follow status and running follower total |
| `interests` | array of objects | each interest has an `id`, `name`, and `selected` flag |

`EditableProfileSection` also keeps a small piece of *local* state (`isEditing`, `tempName`, `tempBio`) that only it needs — it doesn't get lifted to `App.js` because no sibling component needs to know whether the edit form is open.

## Data Flow

```
App.js (holds all shared state)
 ├─ ProfileHeader           (props: user)                         — read only
 ├─ EditableProfileSection  (props: user, onUpdateUser)            — edits user.name / user.bio
 ├─ LikeButton              (props: isLiked, likeCount, onLike)    — toggles like
 ├─ FollowButton            (props: isFollowing, onFollow)         — toggles follow
 ├─ StatsSection            (props: derived numbers)                — display only
 └─ InterestsList           (props: interests, onToggleInterest)
     └─ InterestTag × N     (props: interest, onToggle)            — toggles one interest
```

Data always flows **down** as props. When a user interacts with a child (e.g. taps the like button), the child calls the callback function it was given (`onLike`), which runs the real state-updating logic back in `App.js`. The child never modifies state directly — it just reports "this happened" to its parent.

## Derived Data

`StatsSection` never stores its own numbers in `useState`. Instead, `App.js` computes `selectedInterestCount` fresh on every render:

```js
const selectedInterestCount = interests.filter((i) => i.selected).length;
```

Membership duration is also derived — computed inside `StatsSection` from `user.joinDate` and the current date, rather than being tracked separately.

## Tricky Parts

- **Updating an array immutably**: toggling one interest without mutating the original array required `interests.map(...)`, returning a new object only for the matching `id` and leaving the rest untouched.
- **Updating an object immutably**: `handleUpdateUser` uses `{ ...prevUser, ...updatedFields }` so editing the name doesn't wipe out the bio (or vice versa).
- **Keeping edit-mode state local**: it was tempting to lift `isEditing` up to `App.js`, but since nothing outside `EditableProfileSection` needs it, keeping it local avoids unnecessary re-renders of the whole tree.
- **FlatList inside a ScrollView**: `InterestsList`'s `FlatList` needs `scrollEnabled={false}` so the outer `ScrollView` handles all the scrolling instead of the two lists fighting each other.

## What Was Hardest / Props vs State / Why Callbacks

*(Add your own ~200-word reflection here for submission — this section is intentionally left for you to fill in, since it should reflect your own experience working through the assignment.)*
