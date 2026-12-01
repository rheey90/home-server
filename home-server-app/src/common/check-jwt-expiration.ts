function checkJwtExpiration(token: string | null): boolean {
  if (!token) {
    return true;
  }

  const jwtPayload = JSON.parse(window.atob(token.split('.')[1]));

  const expirationTime = new Date(jwtPayload.exp * 1000);
  const now = new Date();

  const duration = expirationTime.getTime() - now.getTime();

  return duration > 0 ? false : true;
}

export default checkJwtExpiration;
