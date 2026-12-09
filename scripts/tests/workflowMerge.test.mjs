import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { applySyncedProfileToWorkflowConfig } from '../../server/github/workflowMerge.ts';

const DEFAULT_WORKFLOW = {
  schedule: 'daily',
  branch: 'main',
  commitMessage: 'chore: update GitDeck README cards',
  syncProfile: true,
  syncStats: true,
  syncTracks: true,
  syncLanguages: true,
  syncCommits: true,
  syncAvatar: true,
  preferPinnedRepos: true,
  rotateThemes: false,
  rotationPool: ['mixtape'],
};

function makeBaseConfig(overrides = {}) {
  return {
    username: 'octocat',
    displayName: 'Old Name',
    bio: 'Old bio',
    location: 'Old City',
    role: 'Custom Role',
    website: 'https://old.example.com',
    twitter: '@oldhandle',
    linkedin: 'https://linkedin.com/in/old',
    email: 'old@example.com',
    avatarDataUri: 'data:image/png;base64,OLD',
    followers: 10,
    repoCount: 5,
    totalStars: 20,
    yearsActive: 2,
    pullRequests: 4,
    currentStreak: 1,
    longestStreak: 3,
    totalContributions: 40,
    weeklyBars: Array(52).fill(1),
    tracks: [],
    genres: [],
    recentCommits: [],
    workflow: {
      ...DEFAULT_WORKFLOW,
    },
    ...overrides,
  };
}

function makeSyncedPayload(overrides = {}) {
  return {
    username: 'octocat',
    displayName: 'New Octocat',
    bio: 'Fresh GitHub bio',
    location: 'Tokyo, Japan',
    role: 'Open Source Maintainer',
    website: 'https://octocat.dev',
    twitter: '@newoctocat',
    linkedin: 'https://www.linkedin.com/in/newoctocat',
    email: 'new@octocat.dev',
    followers: 420,
    repoCount: 33,
    totalStars: 999,
    yearsActive: 7,
    pullRequests: 64,
    pullRequestsAvailable: true,
    recentCommits: ['gitdeck: feat: sync public profile fields'],
    avatarDataUri: 'data:image/png;base64,NEW',
    tracks: [
      {
        id: 'track-1',
        name: 'gitdeck',
        description: 'README studio',
        stars: 999,
        language: 'TypeScript',
        languageColor: '#3178c6',
        url: 'https://github.com/octocat/gitdeck',
      },
    ],
    genres: [{ name: 'TypeScript', percent: 100, color: '#3178c6' }],
    contributionsAvailable: true,
    contributionsSource: 'graphql',
    contributions: {
      available: true,
      totalContributions: 850,
      currentStreak: 12,
      longestStreak: 45,
      weeklyBars: Array(52).fill(10),
    },
    ...overrides,
  };
}

describe('applySyncedProfileToWorkflowConfig', () => {
  it('updates all public GitHub profile fields when syncProfile is enabled', () => {
    const config = makeBaseConfig();
    const synced = makeSyncedPayload();
    const meta = {
      repoStars: { gitdeck: 999 },
      usedGraphQLPullRequests: true,
      publicProfile: {
        displayName: 'New Octocat',
        bio: 'Fresh GitHub bio',
        location: 'Tokyo, Japan',
        role: 'Open Source Maintainer',
        website: 'https://octocat.dev',
        twitter: '@newoctocat',
        linkedin: 'https://www.linkedin.com/in/newoctocat',
        email: 'new@octocat.dev',
      },
    };

    const next = applySyncedProfileToWorkflowConfig(config, synced, meta);

    assert.equal(next.displayName, 'New Octocat');
    assert.equal(next.bio, 'Fresh GitHub bio');
    assert.equal(next.location, 'Tokyo, Japan');
    assert.equal(next.role, 'Open Source Maintainer');
    assert.equal(next.website, 'https://octocat.dev');
    assert.equal(next.twitter, '@newoctocat');
    assert.equal(next.linkedin, 'https://www.linkedin.com/in/newoctocat');
    assert.equal(next.email, 'new@octocat.dev');
    assert.equal(next.avatarDataUri, 'data:image/png;base64,NEW');
    assert.equal(next.followers, 420);
    assert.equal(next.totalContributions, 850);
  });

  it('preserves existing studio values for fields not publicly set on GitHub instead of overwriting with fallbacks', () => {
    const config = makeBaseConfig({
      location: 'India',
      role: 'Student',
      linkedin: 'https://linkedin.com/in/manual-profile',
      email: 'manual@example.com',
    });
    const synced = makeSyncedPayload({
      location: 'Earth',
      role: 'Developer',
      linkedin: '',
      email: '',
    });
    const meta = {
      repoStars: { gitdeck: 999 },
      usedGraphQLPullRequests: true,
      publicProfile: {
        displayName: 'Updated Name',
        bio: 'Updated bio from GitHub',
        location: '',
        role: '',
        website: '',
        twitter: '',
        linkedin: '',
        email: '',
      },
    };

    const next = applySyncedProfileToWorkflowConfig(config, synced, meta);

    assert.equal(next.displayName, 'Updated Name');
    assert.equal(next.bio, 'Updated bio from GitHub');
    assert.equal(next.location, 'India');
    assert.equal(next.role, 'Student');
    assert.equal(next.website, 'https://old.example.com');
    assert.equal(next.twitter, '@oldhandle');
    assert.equal(next.linkedin, 'https://linkedin.com/in/manual-profile');
    assert.equal(next.email, 'manual@example.com');
  });

  it('keeps custom profile text untouched when syncProfile is disabled', () => {
    const config = makeBaseConfig({
      workflow: {
        ...DEFAULT_WORKFLOW,
        syncProfile: false,
        syncStats: true,
        syncAvatar: false,
      },
    });
    const synced = makeSyncedPayload();
    const meta = {
      repoStars: { gitdeck: 999 },
      usedGraphQLPullRequests: true,
      publicProfile: {
        displayName: 'New Octocat',
        bio: 'Fresh GitHub bio',
        location: 'Tokyo, Japan',
        role: 'Open Source Maintainer',
        website: 'https://octocat.dev',
        twitter: '@newoctocat',
        linkedin: 'https://www.linkedin.com/in/newoctocat',
        email: 'new@octocat.dev',
      },
    };

    const next = applySyncedProfileToWorkflowConfig(config, synced, meta);

    assert.equal(next.displayName, 'Old Name');
    assert.equal(next.bio, 'Old bio');
    assert.equal(next.location, 'Old City');
    assert.equal(next.role, 'Custom Role');
    assert.equal(next.website, 'https://old.example.com');
    assert.equal(next.twitter, '@oldhandle');
    assert.equal(next.linkedin, 'https://linkedin.com/in/old');
    assert.equal(next.email, 'old@example.com');
    assert.equal(next.avatarDataUri, 'data:image/png;base64,OLD');
    assert.equal(next.followers, 420);
  });
});
