# Image Optimization Guide

## Target Rules

- Max width: 1200px
- Format: WebP (jpg/webp requirement satisfied by webp output)
- Max size: 300KB
- Lazy loading: required for rendered images

## 1) Batch Convert Existing Public Images

Command:

```bash
corepack pnpm optimize:images
```

Implementation file:

- scripts/optimize-images.mjs

What it does:

- Scans all raster images in public/
- Converts to .webp
- Resizes to <= 1200px width
- Iteratively compresses to <= 300KB
- Deletes old extension files after conversion

## 2) Upload API Optimization (Dynamic Images)

Implementation file:

- app/api/upload/route.ts

What it does:

- Accepts image uploads
- Re-encodes to webp on server
- Enforces <= 1200px and <= 300KB
- Stores optimized result in Vercel Blob

## 3) Rendering Usage Examples

### Static image (Next Image)

```tsx
import Image from 'next/image'

export function HeroProfileImage() {
  return (
    <Image
      src="/images/main-photo.webp"
      alt="프로필"
      width={310}
      height={310}
      className="rounded-full object-cover"
    />
  )
}
```

### Dynamic image (img + lazy)

```tsx
export function GalleryThumbnail({ path, title }: { path: string; title: string }) {
  return (
    <img
      src={`/api/file?pathname=${encodeURIComponent(path)}`}
      alt={title}
      loading="lazy"
      decoding="async"
      className="h-full w-full object-cover"
    />
  )
}
```

Note:

- next/image is lazy by default unless priority is set.
- Raw img tags must keep loading="lazy" for this project rule.