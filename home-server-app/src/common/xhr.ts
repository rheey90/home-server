import { ENV_CONSTANTS } from '../env.constants';
import { BackendError } from '../interfaces/error.interface';

export class Xhr {
  private static buildUrl(endpoint: string): string {
    return `${ENV_CONSTANTS.backendBaseUrl}/${endpoint}`;
  }

  static upload<T>(
    endpoint: string,
    formData: FormData,
    authentication: boolean,
    onProgress: (percent: number) => void
  ): Promise<T> {
    const url = this.buildUrl(endpoint);

    return new Promise<T>((resolve, reject) => {
      const xhr = new XMLHttpRequest();

      xhr.upload.addEventListener('progress', (e) => {
        if (e.lengthComputable) {
          const percent = Math.round((e.loaded / e.total) * 100);
          onProgress(percent);
        }
      });

      xhr.addEventListener('load', () => {
        if (xhr.status === 201) {
          try {
            const parsed = JSON.parse(xhr.responseText);
            resolve(parsed as T);
          } catch {
            reject(
              new Error('Upload succeeded but response was not valid JSON')
            );
          }
        } else {
          try {
            const errorBody = JSON.parse(xhr.responseText);
            reject(
              new BackendError(
                errorBody.message,
                errorBody.httpStatus,
                errorBody.path,
                errorBody.timestamp
              )
            );
          } catch {
            reject(new Error(`Upload failed: ${xhr.status}`));
          }
        }
      });

      xhr.addEventListener('error', () =>
        reject(new Error('Network error during upload.'))
      );
      xhr.addEventListener('abort', () => reject(new Error('Upload aborted.')));

      xhr.open('POST', url);

      if (authentication) {
        xhr.setRequestHeader(
          'Authorization',
          `Bearer ${localStorage.getItem('home-server-token')}`
        );
      }

      xhr.send(formData);
    });
  }
}
