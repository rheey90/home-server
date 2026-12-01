import type { ColumnType } from "kysely";
export type Generated<T> = T extends ColumnType<infer S, infer I, infer U>
  ? ColumnType<S, I | undefined, U>
  : ColumnType<T, T | undefined, T>;
export type Timestamp = ColumnType<Date, Date | string, Date | string>;

export const Role = {
    ADMIN: "ADMIN",
    USER: "USER"
} as const;
export type Role = (typeof Role)[keyof typeof Role];
export type Playlist = {
    id: Generated<string>;
    title: string;
    description: string | null;
    createdBy: string;
    createdAt: Generated<Timestamp>;
    updatedAt: Generated<Timestamp>;
};
export type PlaylistItem = {
    id: Generated<string>;
    playlistId: string;
    songId: string;
    position: number;
    createdAt: Generated<Timestamp>;
    updatedAt: Generated<Timestamp>;
};
export type Song = {
    id: Generated<string>;
    title: string;
    artist: string;
    album: string;
    duration: number;
    directory: string;
    uploadedBy: string;
    createdAt: Generated<Timestamp>;
    updatedAt: Generated<Timestamp>;
};
export type User = {
    id: Generated<string>;
    username: string;
    password: string;
    streamId: Generated<string>;
    isActive: Generated<boolean>;
    role: Generated<Role>;
    createdAt: Generated<Timestamp>;
    updatedAt: Generated<Timestamp>;
};
export type DB = {
    Playlist: Playlist;
    PlaylistItem: PlaylistItem;
    Song: Song;
    User: User;
};
