export interface UserCreateReqDto {
  username: string;
  password: string;
}

export interface UserCreateResDto {
  message: string;
  data: {
    id: string;
    username: string;
    isActive: boolean;
    role: string;
    createdAt: Date;
    updatedAt: Date;
  };
}
