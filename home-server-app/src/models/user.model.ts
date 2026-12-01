export interface UserModel {
  id: string;
  username: string;
  password: string;
  isActive: boolean;
  role: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface UserWithoutPassword {
  id: string;
  username: string;
  isActive: boolean;
  role: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface UserWithoutPasswordForPagination extends UserWithoutPassword {
  page: number;
}
