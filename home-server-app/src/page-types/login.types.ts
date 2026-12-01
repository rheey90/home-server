export interface AuthLoginReqDto {
  username: string;
  password: string;
}

export interface AuthLoginResDto {
  message: string;
  access_token: string;
}
