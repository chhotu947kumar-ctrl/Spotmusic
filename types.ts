export type Platform = 'all' | 'spotify' | 'youtube';

export type SearchTab = 'all' | 'videos' | 'tracks' | 'artists' | 'albums' | 'playlists';

export type SearchHistoryCategory = 'artist' | 'album' | 'track' | 'video' | 'playlist' | 'query';

export interface SearchHistoryItem {
  id: string;
  query: string;
  category: SearchHistoryCategory;
  subtitle?: string;
  platform?: Platform;
  thumbnail?: string;
  timestamp: number;
  useCount?: number;
  trackData?: TrackItem;
  artistData?: ArtistItem;
  albumData?: AlbumItem;
}

export interface TrackItem {
  id: string;
  title: string;
  artist: string;
  album?: string;
  thumbnail: string;
  durationMs?: number;
  durationFormatted?: string;
  platform: 'spotify' | 'youtube';
  spotifyUri?: string;
  spotifyId?: string;
  youtubeId?: string;
  youtubeUrl?: string;
  previewUrl?: string;
  viewCount?: string;
  releaseDate?: string;
  isExplicit?: boolean;
  popularity?: number;
  channelTitle?: string;
  description?: string;
  similarityTag?: string;
  similarityScore?: number;
  videoType?: 'official_mv' | 'beat_remix' | 'live' | 'lyric_video' | 'audio_8d' | 'instrumental';
  quality?: string;
  bpm?: number;
  keyScale?: string;
}

export interface ArtistItem {
  id: string;
  name: string;
  image: string;
  followers?: string;
  genre?: string;
  platform: 'spotify' | 'youtube';
  spotifyUrl?: string;
  youtubeChannelId?: string;
}

export interface AlbumItem {
  id: string;
  title: string;
  artist: string;
  image: string;
  year?: string;
  totalTracks?: number;
  platform: 'spotify' | 'youtube';
  spotifyUrl?: string;
}

export interface PlaylistItem {
  id: string;
  title: string;
  author: string;
  image: string;
  trackCount?: number;
  platform: 'spotify' | 'youtube';
  youtubePlaylistId?: string;
  spotifyPlaylistId?: string;
}

export interface SearchResponse {
  query: string;
  platform: Platform;
  unified: TrackItem[];
  spotifyTracks: TrackItem[];
  youtubeVideos: TrackItem[];
  artists: ArtistItem[];
  albums: AlbumItem[];
  playlists: PlaylistItem[];
  aiSummary?: string;
  suggestedQueries?: string[];
}

export interface SyncedLyricLine {
  time: number;
  text: string;
}

export interface LyricsResponse {
  trackTitle: string;
  artist: string;
  lyrics: string;
  source?: string;
  isSynced?: boolean;
  syncedLyrics?: string;
  syncedLines?: SyncedLyricLine[];
}

export interface UserPlaylist {
  id: string;
  name: string;
  description?: string;
  createdAt: number;
  tracks: TrackItem[];
  coverImage?: string;
}

export interface UserAccount {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  provider: 'gmail' | 'google' | 'spotify' | 'youtube' | 'guest';
  connectedAt: number;
  isPrimary?: boolean;
}

export interface UserProfile {
  name: string;
  email?: string;
  avatar?: string;
  tier: string;
  accounts: UserAccount[];
  audioQuality: 'lossless' | 'high' | 'normal';
  autoSync: boolean;
}

export interface RelatedTracksResponse {
  seedTrack: {
    title: string;
    artist: string;
  };
  filter: string;
  tracks: TrackItem[];
  vibeSummary?: string;
}

