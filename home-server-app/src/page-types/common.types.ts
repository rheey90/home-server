export interface BaseResDto {
  message: string;
}

export interface SuccessFail<T, U> {
  success: T[];
  fails: U[];
}

export interface Count {
  count: number;
}
