export type GalleryItem = {
  src: string;
  category: "Weddings" | "Baby Shoots" | "Events" | "Cinematic";
  alt: string;
};

export const gallery: GalleryItem[] = [
  { src: "https://images.unsplash.com/photo-1519741497674-611481863552?w=1200&q=80", category: "Weddings", alt: "Wedding ceremony" },
  { src: "https://images.unsplash.com/photo-1606800052052-a08af7148866?w=1200&q=80", category: "Weddings", alt: "Bride and groom" },
  { src: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=1200&q=80", category: "Weddings", alt: "Wedding rings" },
  { src: "https://images.unsplash.com/photo-1525772764200-be829a350797?w=1200&q=80", category: "Weddings", alt: "Wedding rituals" },
  { src: "https://images.unsplash.com/photo-1519689680058-324335c77eba?w=1200&q=80", category: "Baby Shoots", alt: "Baby shoot" },
  { src: "https://images.unsplash.com/photo-1555252333-9f8e92e65df9?w=1200&q=80", category: "Baby Shoots", alt: "Newborn portrait" },
  { src: "https://images.unsplash.com/photo-1546015720-b8b30df5aa27?w=1200&q=80", category: "Baby Shoots", alt: "Baby themed setup" },
  { src: "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=1200&q=80", category: "Events", alt: "Birthday event" },
  { src: "https://images.unsplash.com/photo-1505691938895-1758d7feb511?w=1200&q=80", category: "Events", alt: "Housewarming" },
  { src: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=1200&q=80", category: "Events", alt: "Puberty function" },
  { src: "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?w=1200&q=80", category: "Cinematic", alt: "Cinematic portrait" },
  { src: "https://images.unsplash.com/photo-1502635385003-ee1e6a1a742d?w=1200&q=80", category: "Cinematic", alt: "Cinematic shot" },
  { src: "https://images.unsplash.com/photo-1520854221256-17451cc331bf?w=1200&q=80", category: "Cinematic", alt: "Cinematic mood" },
];
