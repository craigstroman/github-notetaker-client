export interface iUserProfile {
  login: string;
  id: number;
  avatar_url: string;
  html_url: string;
  name: string;
  company: string | null;
  blog: string | null;
  location: string | null;
  email: string | null;
  bio: string | null;
  public_repos: number;
  followers: number;
  following: number;
  created_at: string;
  updated_at: string;
  followers_url: string;
  following_url: string;
  repos_url: string;
  organizations_url: string;
  starred_url: string;
  subscriptions_url: string;
  events_url: string;
  received_events_url: string;
}

export interface iProfile {
  id: number;
  name: string;
  email: string;
  provider: string;
  oauth_id: string;
  profile_picture: string;
  createdAt: string;
  updatedAt: string;
}
