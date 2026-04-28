export function getXpByDifficulty(difficulty) {
    if (difficulty === 'easy') return 20;
    if (difficulty === 'medium') return 50;
    if (difficulty === 'hard') return 100;
    return 10;
}

export function calculateLevel(xp) {
    return Math.floor(xp / 100) + 1;
}

export function calculateProgress(xp) {
    return xp % 100;
}

export function getRank(level) {
    if (level >= 11) return 'Legend';
    if (level >= 7) return 'Hero';
    if (level >= 4) return 'Adventurer';
    return 'Beginner';
}

export function getAchievements({ xp, quests }) {
    const completed = quests.filter((q) => q.completed).length;
    const level = calculateLevel(xp);

    const achievements = [];

    if (completed >= 1) achievements.push('First Quest Completed');
    if (xp >= 100) achievements.push('100 XP Earned');
    if (completed >= 5) achievements.push('5 Quests Completed');
    if (level >= 5) achievements.push('Level 5 Reached');

    return achievements;
}
