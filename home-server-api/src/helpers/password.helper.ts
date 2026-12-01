import { compare, hash } from 'bcrypt';

export class PasswordHelper {
  static async encryptPassword(
    password: string,
    passwordSalt: number
  ): Promise<string> {
    return await hash(password, passwordSalt);
  }

  static async comparePasswords(
    enteredPassword: string,
    savedPassword: string
  ): Promise<boolean> {
    return await compare(enteredPassword, savedPassword);
  }
}
