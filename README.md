# www

Astro + Tailwind + React + MDX + Keystatic, deployed to Cloudflare.

```sh
pnpm dev
pnpm build
```

## More about me

The hobbies on the homepage are listed in `src/lib/hobbies.ts`. To swap one, change its line there, put the image in `src/assets/hobbies/` and the clip, if there is one, in `public/videos/`. This repo is public and phone files carry GPS, so strip the metadata from both (for images, `magick in.jpg -auto-orient -strip out.jpg`). To make a clip fit (4:5, silent, web-ready):

```sh
ffmpeg -i in.mov -t 6 -vf "crop='min(iw,ih*4/5)':'min(ih,iw*5/4)',scale=640:800,format=yuv420p" -an -dn -map_metadata -1 -c:v libx264 -crf 27 -movflags +faststart public/videos/name.mp4
```

`src/worker.ts` serves `/videos/*` with HTTP range support, which Safari needs to play video. It reads each clip into memory, so keep clips to a few MB.
