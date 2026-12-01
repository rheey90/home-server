import { createHmac } from 'crypto';

export class StreamHelper {
  static encryptUrl(
    songId: string,
    streamId: string,
    streamSecret: string
  ): string {
    const exp = Date.now() + 5 * 60 * 100000;
    const payload = `${songId}:${streamId}:${exp}`;
    const sig = createHmac('sha256', streamSecret)
      .update(payload)
      .digest('hex');

    return `stream/${songId}?exp=${exp}&sig=${sig}`;
  }
}
