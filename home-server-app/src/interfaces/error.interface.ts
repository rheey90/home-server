export class BackendError {
  message: string;
  httpStatus: number;
  path: string;
  timestamp: string;

  constructor(
    message: string,
    httpStatus: number,
    path: string,
    timestamp: string
  ) {
    this.message = message;
    this.httpStatus = httpStatus;
    this.path = path;
    this.timestamp = timestamp;
  }
}
