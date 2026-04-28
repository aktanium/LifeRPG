# Architecture

## Frontend

React is used for building the user interface.

## Components

- App.jsx — main state management
- AddQuest.jsx — quest creation form
- QuestList.jsx — quest display and actions
- PlayerCard.jsx — player level and XP
- StatsCard.jsx — completed and active quest statistics

## Data Storage

The project uses localStorage.

## Game Logic

Game calculations are stored in:

src/utils/gameLogic.js

Functions:

- getXpByDifficulty
- calculateLevel
- calculateProgress
