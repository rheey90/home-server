import z from 'zod';

export const addPlaylistSchema = z.object({
  title: z.string({ error: 'Playlist title must be string.' }),
  description: z.string({ error: 'Playlist description must be string.' })
});

export const addPlaylistDefaultValues = {
  title: '',
  description: ''
};
