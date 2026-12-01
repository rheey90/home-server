export class UploadHelper {
  static handleMetadataName(metadata: string): string {
    const regex = /\s+/;

    const regexTest = regex.test(metadata);

    return regexTest
      ? metadata
          .split(regex)
          .map((word) => word.toLowerCase())
          .join('-')
      : metadata.toLowerCase();
  }
}
