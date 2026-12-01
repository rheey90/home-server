import { ENV_CONSTANTS } from '../env.constants';
import { BackendError } from '../interfaces/error.interface';

export class Fetch {
  private static buildUrl(endpoint: string): string {
    return `${ENV_CONSTANTS.backendBaseUrl}/${endpoint}`;
  }

  static async get<T>(endpoint: string, authentication: boolean): Promise<T> {
    const url = this.buildUrl(endpoint);

    const response = authentication
      ? await fetch(url, {
          method: 'GET',
          headers: {
            Authorization: `Bearer ${localStorage.getItem('home-server-token')}`
          }
        })
      : await fetch(url, { method: 'GET' });

    if (!response.ok) {
      const errorBody = await response.json();

      throw new BackendError(
        errorBody.message,
        errorBody.httpStatus,
        errorBody.path,
        errorBody.timestamp
      );
    }

    return (await response.json()) as T;
  }

  static async post<T, U>(
    endpoint: string,
    authentication: boolean,
    body: T
  ): Promise<U> {
    const url = this.buildUrl(endpoint);

    const response = authentication
      ? await fetch(url, {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${localStorage.getItem('home-server-token')}`,
            'Content-Type': 'application/json'
          },
          body: JSON.stringify(body)
        })
      : await fetch(url, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(body)
        });

    if (!response.ok) {
      const errorBody = await response.json();

      throw new BackendError(
        errorBody.message,
        errorBody.httpStatus,
        errorBody.path,
        errorBody.timestamp
      );
    }

    return (await response.json()) as U;
  }

  static async patch<T, U>(
    endpoint: string,
    authentication: boolean,
    body: T
  ): Promise<U> {
    const url = this.buildUrl(endpoint);

    const response = authentication
      ? await fetch(url, {
          method: 'PATCH',
          headers: {
            Authorization: `Bearer ${localStorage.getItem('home-server-token')}`,
            'Content-Type': 'application/json'
          },
          body: JSON.stringify(body)
        })
      : await fetch(url, {
          method: 'PATCH',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(body)
        });

    if (!response.ok) {
      const errorBody = await response.json();

      throw new BackendError(
        errorBody.message,
        errorBody.httpStatus,
        errorBody.path,
        errorBody.timestamp
      );
    }

    return (await response.json()) as U;
  }

  static async put<T, U>(
    endpoint: string,
    authentication: boolean,
    body: T
  ): Promise<U> {
    const url = this.buildUrl(endpoint);

    const response = authentication
      ? await fetch(url, {
          method: 'PUT',
          headers: {
            Authorization: `Bearer ${localStorage.getItem('home-server-token')}`,
            'Content-Type': 'application/json'
          },
          body: JSON.stringify(body)
        })
      : await fetch(url, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(body)
        });

    if (!response.ok) {
      const errorBody = await response.json();

      throw new BackendError(
        errorBody.message,
        errorBody.httpStatus,
        errorBody.path,
        errorBody.timestamp
      );
    }

    return (await response.json()) as U;
  }

  static async delete<T>(
    endpoint: string,
    authentication: boolean
  ): Promise<T> {
    const url = this.buildUrl(endpoint);

    const response = authentication
      ? await fetch(url, {
          method: 'DELETE',
          headers: {
            Authorization: `Bearer ${localStorage.getItem('home-server-token')}`
          }
        })
      : await fetch(url, { method: 'DELETE' });

    if (!response.ok) {
      const errorBody = await response.json();

      throw new BackendError(
        errorBody.message,
        errorBody.httpStatus,
        errorBody.path,
        errorBody.timestamp
      );
    }

    return (await response.json()) as T;
  }
}
