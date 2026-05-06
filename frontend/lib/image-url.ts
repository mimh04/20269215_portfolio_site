const ARTS_SCHEME = 'arts://'

export function buildArtImageToken(relativePath: string): string {
  return `${ARTS_SCHEME}${relativePath}`
}

export function isArtImageToken(value: string): boolean {
  return value.startsWith(ARTS_SCHEME)
}

export function resolveGalleryImageUrl(pathValue: string): string {
  if (isArtImageToken(pathValue)) {
    const relativePath = pathValue.slice(ARTS_SCHEME.length)
    return `/api/arts/file?path=${encodeURIComponent(relativePath)}`
  }

  return `/api/file?pathname=${encodeURIComponent(pathValue)}`
}
