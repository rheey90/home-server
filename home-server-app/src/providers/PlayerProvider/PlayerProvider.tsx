import { useEffect, useRef, useState } from 'react';
import type { PlayerProviderProps } from './PlayerProvider.interface';
import type { SongModel } from '../../models/song.model';
import type { PlaylistItemWithSong } from '../../models/playlistItem.model';
import { PlayerContext } from '../../contexts/PlayerContext/PlayerContext';
import type { PlayerContextValue } from '../../contexts/PlayerContext/PlayerContext.value';
import { ENV_CONSTANTS } from '../../env.constants';
import shuffleQueue from '../../common/shuffle-queue';

export function PlayerProvider({ children }: PlayerProviderProps) {
  const [streamId, setStreamId] = useState<string>('');
  const [originalQueue, setOriginalQueue] = useState<
    SongModel[] | PlaylistItemWithSong[]
  >([]);
  const [queue, setQueue] = useState<SongModel[] | PlaylistItemWithSong[]>([]);
  const [queueOpen, setQueueOpen] = useState<boolean>(false);
  const [index, setIndex] = useState<number>(-1);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [currentTime, setCurrentTime] = useState<number>(0);
  const [duration, setDuration] = useState<number>(0);
  const [shuffle, setShuffle] = useState<boolean>(false);
  const [repeat, setRepeat] = useState<'off' | 'one' | 'all'>('off');
  const [sliderVolume, setSliderVolume] = useState<number>(1.0);
  const [muted, setMuted] = useState<boolean>(false);

  const audioRef = useRef<HTMLAudioElement | null>(null);

  const current = index >= 0 ? (queue[index] ?? null) : null;

  const volume = muted ? 0 : sliderVolume * sliderVolume;

  const objectUrlsRef = useRef<Set<string>>(new Set());

  useEffect(() => {
    return () => {
      // eslint-disable-next-line react-hooks/exhaustive-deps
      objectUrlsRef.current.forEach((url) => URL.revokeObjectURL(url));
    };
  }, []);

  function setVolume(value: number): void {
    const clamped = Math.min(1, Math.max(0, value));

    setSliderVolume(clamped);

    if (clamped > 0 && muted) setMuted(false);
  }

  function toggleMute(): void {
    setMuted((muted) => !muted);
  }

  function toggleShuffle(): void {
    setOriginalQueue(queue);
    setShuffle(!shuffle);

    if (shuffle) {
      const shuffledQueue = shuffleQueue(queue);

      setQueue(shuffledQueue);
    } else {
      setQueue(originalQueue);
    }
  }

  function loadAndPlay(track: SongModel | PlaylistItemWithSong) {
    const audio = audioRef.current;

    if (!audio) return;

    const audioUrl = `${ENV_CONSTANTS.backendBaseUrl}/${track.signedUrl}&streamId=${streamId}`;

    audio.src = audioUrl;
    audio.currentTime = 0;

    setCurrentTime(0);

    audio
      .play()
      .then(() => setIsPlaying(true))
      .catch((error) => {
        console.log('[player] play() failed:', error, 'src:', track.directory);
        setIsPlaying(false);
      });
  }

  function playTrackFromList(
    trackId: string,
    list: SongModel[] | PlaylistItemWithSong[]
  ): void {
    const index = list.findIndex((track) => track.id === trackId);

    if (index === -1) return;

    setQueue(list);
    setIndex(index);
    // setCurrentTime(0);
    loadAndPlay(list[index]);
  }

  function togglePlay(): void {
    const audio = audioRef.current;

    if (!audio || !current) return;

    if (audio.paused) {
      audio
        .play()
        .then(() => setIsPlaying(true))
        .catch((error) => {
          console.log('[player] play() failed:', error);
          setIsPlaying(false);
        });
    } else {
      audio.pause();
      setIsPlaying(false);
    }
  }

  function next(): void {
    if (!queue.length) return;

    let newIndex: number;

    if (shuffle) {
      newIndex = Math.floor(Math.random() * queue.length);
      console.log('INDEX:', index);
    } else if (index < queue.length - 1) {
      newIndex = index + 1;
    } else if (repeat === 'all') {
      newIndex = 0;
    } else {
      audioRef.current?.pause();
      setIsPlaying(false);
      return;
    }

    setIndex(newIndex);
    loadAndPlay(queue[newIndex]);
  }

  function prev(): void {
    const audio = audioRef.current;

    if (currentTime > 3 || index === 0) {
      if (audio) audio.currentTime = 0;
      setCurrentTime(0);
    } else {
      const newIndex = Math.max(0, index - 1);
      setIndex(newIndex);
      loadAndPlay(queue[newIndex]);
    }
  }

  function seek(time: number): void {
    const audio = audioRef.current;

    if (audio) audio.currentTime = time;

    setCurrentTime(time);
  }

  function handleEnded() {
    const audio = audioRef.current;

    if (!audio) return;

    if (repeat === 'one') {
      audio.currentTime = 0;
      audio
        .play()
        .catch((error) => console.log('[player] play() failed:', error));
      return;
    }
    next();
  }

  useEffect(() => {
    const audio = audioRef.current;

    if (!audio) return;

    const onTimeUpdate = () => setCurrentTime(audio.currentTime);
    const onLoadedMetadata = () => setDuration(audio.duration || 0);
    const onEnded = () => handleEnded();
    const onError = () => {
      console.log(
        '[player] <audio> error:',
        audio.error,
        'src:',
        audio.currentSrc
      );
      setIsPlaying(false);
    };

    audio.addEventListener('timeupdate', onTimeUpdate);
    audio.addEventListener('loadedmetadata', onLoadedMetadata);
    audio.addEventListener('ended', onEnded);
    audio.addEventListener('error', onError);

    return () => {
      audio.removeEventListener('timeupdate', onTimeUpdate);
      audio.removeEventListener('loadedmetadata', onLoadedMetadata);
      audio.removeEventListener('ended', onEnded);
      audio.removeEventListener('error', onError);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [repeat]);

  useEffect(() => {
    const audio = audioRef.current;

    if (!audio) return;

    audio.volume = volume;
    audio.muted = muted;
  }, [volume, muted]);

  const value: PlayerContextValue = {
    streamId,
    queue,
    queueOpen,
    current,
    index,
    isPlaying,
    currentTime,
    shuffle,
    repeat,
    volume,
    sliderVolume,
    muted,
    duration: duration || 0,
    playTrackFromList,
    togglePlay,
    toggleShuffle,
    next,
    prev,
    seek,
    setQueue,
    setQueueOpen,
    setStreamId,
    setShuffle,
    setRepeat,
    setVolume,
    toggleMute
  };

  return (
    <PlayerContext.Provider value={value}>
      {children}
      <audio
        ref={audioRef}
        preload="metadata"
        style={{ display: 'none' }}
        aria-hidden="true"
      />
    </PlayerContext.Provider>
  );
}
