import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

type AOCResponse = {
  members: Record<string, AOCMemberEntry>;
};

export type AOCMemberEntry = {
  local_score: number;
  completion_day_level: Record<string, CompletionDayLevel>;
  name: string;
};

type CompletionDayLevel = {
  // We don't care about the actual content, just that it's present
  1?: object;
  2?: object;
};

/**
 * The AOC api slice for Radio.
 */
export const adventOfCode = createApi({
  reducerPath: 'aoc',
  baseQuery: fetchBaseQuery({
    baseUrl: `https://adventofcode.com/${new Date().getFullYear()}/leaderboard/private/view/`,
  }),
  endpoints: (build) => ({
    aocLeaderboard: build.query<AOCMemberEntry[], void>({
      query: () => `${import.meta.env.VITE_AOC_LEADERBOARD_ID_AND_KEY}`,
      transformResponse: (result: AOCResponse): AOCMemberEntry[] => {
        const members: AOCMemberEntry[] = [];
        for (const key in result.members) {
          members.push(result.members[key]);
        }
        members.sort((a, b) => b.local_score - a.local_score);
        return members.filter((member) => member.local_score > 0);
      },
    }),
  }),
});

export const { useAocLeaderboardQuery } = adventOfCode;
