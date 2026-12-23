// The "More about me" pile on the homepage, top photo first; made for 3 to 6 of them. To swap one: change its line here and add the files.
// image: in src/assets/hobbies/, cropped to 4:5 at build time.
// video: optional, in public/videos/, 4:5, a few seconds, no audio, H.264 MP4 (yuv420p, faststart).
// The repo is public and phone files carry GPS: strip the metadata before adding any (see the README).
export type Hobby = { title: string; image: Promise<{ default: ImageMetadata }>; alt: string; video?: string };

export const hobbies: Hobby[] = [
  { title: 'Jiu-jitsu', image: import('../assets/hobbies/jiu-jitsu.jpg'), alt: 'Two smiling men in jiu-jitsu uniforms, one in black with a white belt and one in white with a black belt', video: '/videos/jiu-jitsu.mp4' },
  { title: 'Hiking', image: import('../assets/hobbies/hiking.jpg'), alt: 'A man with a backpack and mirrored sunglasses touching his cap, with rounded rock peaks behind him', video: '/videos/hiking.mp4' },
  { title: 'FCBarcelona', image: import('../assets/hobbies/football.jpg'), alt: 'A woman in a red and blue football scarf and a man in a cap sticking out their tongues in a lift mirror', video: '/videos/football.mp4' },
  { title: 'Travelling', image: import('../assets/hobbies/travelling.jpg'), alt: 'A smiling man in a cap and sunglasses below a huge statue of Christ with open arms, with a crowd on the steps behind', video: '/videos/travelling.mp4' },
  { title: 'Road trips', image: import('../assets/hobbies/road-trips.jpg'), alt: 'A man in a cap and sunglasses at the wheel of a car with an open sunroof, with trees outside', video: '/videos/road-trips.mp4' },
  { title: 'Wildlife', image: import('../assets/hobbies/wildlife.jpg'), alt: 'A man on a boat at night holding a small caiman across his lap', video: '/videos/wildlife.mp4' },
];
