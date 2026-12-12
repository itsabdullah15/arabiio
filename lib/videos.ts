// Real videos from https://www.youtube.com/@ArabiioStudio (titles are the originals).
export const YOUTUBE_CHANNEL = "https://www.youtube.com/@ArabiioStudio";

export type Video = { id: string; title: string; category?: "corporate" | "ads" };

export const videos: Video[] = [
  { id: "NcP6EdCQm1s", title: "First Response Healthcare: Transforming Home Healthcare in the Middle East", category: "corporate" },
  { id: "3njkD-x9wlo", title: "Corporate Events Reimagined: Shimadzu's 150th Anniversary in Dubai", category: "corporate" },
  { id: "654KuKuYQ-s", title: "A Cinematic Arabian Night: The Ultimate Desert Camp Experience", category: "corporate" },
  { id: "aiRYb7xF1Ck", title: "Cinematic Sharjah: A Journey Through Art and Heritage", category: "corporate" },
  { id: "BzMDEEsJ2n8", title: "Sizters app commercial video", category: "ads" },
  { id: "2UVoTc-VNPQ", title: "Lapels Bespoke Commercial Video", category: "ads" },
  { id: "50Z9p5U1yvY", title: "How We Helped Nexture Stand Out in the UAE Market" },
];

export const testimonialVideo = videos.find((v) => v.id === "50Z9p5U1yvY")!;

export const showcase = ["NcP6EdCQm1s", "654KuKuYQ-s", "3njkD-x9wlo", "BzMDEEsJ2n8", "2UVoTc-VNPQ"].map((id) => videos.find((v) => v.id === id)!);


// YouTube id of the About page film. Leave null to show the placeholder until the video is ready.
export const aboutVideoId: string | null = null;
