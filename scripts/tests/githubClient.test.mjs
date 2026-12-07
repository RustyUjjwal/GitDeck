import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { mergeGitHubSyncIntoConfig } from '../../src/services/githubClient.ts';

function makePrevConfig(overrides = {}) {
  return {
    username: 'octocat',
    displayName: 'Old Name',
    bio: 'Old bio',
    location: 'Old City',
    role: 'Developer',
    website: 'https://example.com',
    followers: 10,
    repoCount: 5,
    totalStars: 20,
    yearsActive: 2,
    pullRequests: 0,
    recentCommits: [],
    avatarDataUri: '',
    nowPlayingIndex: 0,
    tracks: [],
    genres: [],
    currentStreak: 0,
    longestStreak: 0,
    totalContributions: 0,
    weeklyBars: Array(52).fill(0),
    ...overrides,
  };
}

function makeBaseSyncPayload(overrides = {}) {
  return {
    username: 'octocat',
    displayName: 'The Octocat',
    bio: 'GitHub mascot',
    location: 'San Francisco',
    role: 'Developer',
    website: 'https://github.com/octocat',
    followers: 120,
    repoCount: 18,
    totalStars: 500,
    yearsActive: 6,
    pullRequests: 0,
    pullRequestsAvailable: false,
    recentCommits: [],
    avatarDataUri: '',
    tracks: [
      {
        id: 't1',
        name: 'gitdeck',
        description: 'README studio',
        language: 'TypeScript',
        languageColor: '#3178c6',
        stars: 500,
        url: 'https://github.com/octocat/gitdeck',
        duration: '4:10',
      },
    ],
    genres: [{ name: 'TypeScript', percent: 100, color: '#3178c6' }],
    contributionsAvailable: false,
    contributionsSource: 'unavailable',
    contributions: {
      available: false,
      currentStreak: 0,
      longestStreak: 0,
      totalContributions: 0,
      weeklyBars: Array(52).fill(0),
    },
    ...overrides,
  };
}

describe('mergeGitHubSyncIntoConfig', () => {
  it('preserves existing activity stats and PR count when re-syncing the same user with unavailable contributions', () => {
    const existingBars = Array.from({ length: 52 }, (_, i) => (i % 5) + 1);
    const prev = makePrevConfig({
      username: 'OctoCat',
      currentStreak: 14,
      longestStreak: 42,
      totalContributions: 1234,
      pullRequests: 77,
      weeklyBars: existingBars,
    });

    const merged = mergeGitHubSyncIntoConfig(prev, makeBaseSyncPayload({ username: 'octocat' }));

    assert.equal(merged.currentStreak, 14);
    assert.equal(merged.longestStreak, 42);
    assert.equal(merged.totalContributions, 1234);
    assert.equal(merged.pullRequests, 77);
    assert.deepEqual(merged.weeklyBars, existingBars);
    assert.equal(merged.followers, 120);
  });

  it('zeros unavailable activity stats and PR count when switching to a different GitHub user', () => {
    const existingBars = Array.from({ length: 52 }, () => 8);
    const prev = makePrevConfig({
      username: 'alice',
      currentStreak: 20,
      longestStreak: 60,
      totalContributions: 2000,
      pullRequests: 95,
      weeklyBars: existingBars,
    });

    const merged = mergeGitHubSyncIntoConfig(prev, makeBaseSyncPayload({ username: 'bob' }));

    assert.equal(merged.username, 'bob');
    assert.equal(merged.currentStreak, 0);
    assert.equal(merged.longestStreak, 0);
    assert.equal(merged.totalContributions, 0);
    assert.equal(merged.pullRequests, 0);
    assert.ok(merged.weeklyBars.every((v) => v === 0));
  });

  it('overwrites stats cleanly when fresh contributions and PR data are available', () => {
    const freshBars = Array.from({ length: 52 }, (_, i) => i % 4);
    const prev = makePrevConfig({
      username: 'octocat',
      currentStreak: 1,
      longestStreak: 2,
      totalContributions: 3,
      pullRequests: 4,
    });

    const merged = mergeGitHubSyncIntoConfig(
      prev,
      makeBaseSyncPayload({
        username: 'octocat',
        pullRequests: 88,
        pullRequestsAvailable: true,
        contributionsAvailable: true,
        contributionsSource: 'graphql',
        contributions: {
          available: true,
          currentStreak: 9,
          longestStreak: 31,
          totalContributions: 650,
          weeklyBars: freshBars,
        },
      })
    );

    assert.equal(merged.currentStreak, 9);
    assert.equal(merged.longestStreak, 31);
    assert.equal(merged.totalContributions, 650);
    assert.equal(merged.pullRequests, 88);
    assert.deepEqual(merged.weeklyBars, freshBars);
  });
});
