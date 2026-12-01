/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_CONTENTFUL_SPACE_ID: string;
  readonly VITE_CONTENTFUL_ACCESS_TOKEN: string;
  readonly VITE_CONTENTFUL_ENVIRONMENT: string;

  readonly VITE_LOGO: string;
  readonly VITE_TAVERN_API_BASE?: string;

  readonly VITE_LOAD_INTERVAL: string;
  readonly VITE_NEXT_INTERVAL: string;

  readonly VITE_COMMITTEECLASH_GRAPH?: string;

  readonly VITE_SNOW_HEIGHT_URL?: string;

  readonly VITE_WEATHER_API_TOKEN: string;

  readonly VITE_AOC_LEADERBOARD_ID_AND_KEY?: string;

  readonly VITE_SHOW_ACTIVITIES_PAGE?: string;
  readonly VITE_SHOW_ADVERTISEMENT_PAGE?: string;
  readonly VITE_SHOW_AOC_PAGE?: string;
  readonly VITE_SHOW_BOARDTEXT_PAGE?: string;
  readonly VITE_SHOW_COMMITS_PAGE?: string;
  readonly VITE_SHOW_COMMITTEECLASH_PAGE?: string;
  readonly VITE_SHOW_QUOTES_PAGE?: string;
  readonly VITE_SHOW_SNOWHEIGHT_PAGE?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
