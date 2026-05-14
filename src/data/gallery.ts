export type GalleryItem = {
  src: string;
  category: "Weddings" | "Baby Shoots" | "Events" | "Cinematic";
  alt: string;
};

export const gallery: GalleryItem[] = [
  // Weddings
  { src: "https://images.unsplash.com/photo-1519741497674-611481863552?w=1200&q=80", category: "Weddings", alt: "Wedding ceremony" },
  { src: "https://images.unsplash.com/photo-1606800052052-a08af7148866?w=1200&q=80", category: "Weddings", alt: "Bride and groom" },
  { src: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=1200&q=80", category: "Weddings", alt: "Wedding rings" },
  { src: "https://images.unsplash.com/photo-1525772764200-be829a350797?w=1200&q=80", category: "Weddings", alt: "Wedding rituals" },
  { src: "https://images.unsplash.com/photo-1583939003579-730e3918a45a?w=1200&q=80", category: "Weddings", alt: "Traditional wedding" },
  { src: "https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=1200&q=80", category: "Weddings", alt: "Bridal portrait" },
  { src: "https://images.unsplash.com/photo-1591604466107-ec97de577aff?w=1200&q=80", category: "Weddings", alt: "Wedding couple" },
  { src: "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?w=1200&q=80", category: "Weddings", alt: "Wedding reception" },

  // Baby Shoots
  { src: "https://images.unsplash.com/photo-1519689680058-324335c77eba?w=1200&q=80", category: "Baby Shoots", alt: "Baby shoot" },
  { src: "https://images.unsplash.com/photo-1555252333-9f8e92e65df9?w=1200&q=80", category: "Baby Shoots", alt: "Newborn portrait" },
  { src: "https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?w=1200&q=80", category: "Baby Shoots", alt: "Baby themed setup" },
  { src: "https://images.unsplash.com/photo-1544126592-807ade215a0b?w=1200&q=80", category: "Baby Shoots", alt: "Cute baby smiling" },
  { src: "https://images.unsplash.com/photo-1492725764893-90b379c2b6e7?w=1200&q=80", category: "Baby Shoots", alt: "Baby with parents" },

  // Events
  { src: "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=1200&q=80", category: "Events", alt: "Birthday event" },
  { src: "https://images.unsplash.com/photo-1505691938895-1758d7feb511?w=1200&q=80", category: "Events", alt: "Housewarming" },
  { src: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=1200&q=80", category: "Events", alt: "Puberty function" },
  { src: "https://sidphoto.in/wp-content/uploads/2024/09/WhatsApp-Image-2024-09-23-at-15.46.39-22.jpeg", category: "Events", alt: "Puberty function ceremony" },
  { src: "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?w=1200&q=80", category: "Events", alt: "Family celebration" },
  { src: "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=1200&q=80", category: "Events", alt: "Birthday cake cutting" },

  // Cinematic
  { src: "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?w=1200&q=80", category: "Cinematic", alt: "Cinematic portrait" },
  { src: "https://images.unsplash.com/photo-1502635385003-ee1e6a1a742d?w=1200&q=80", category: "Cinematic", alt: "Cinematic shot" },
  { src: "https://images.unsplash.com/photo-1520854221256-17451cc331bf?w=1200&q=80", category: "Cinematic", alt: "Cinematic mood" },
  { src: "https://images.unsplash.com/photo-1485463611174-f302f6a5c1c9?w=1200&q=80", category: "Cinematic", alt: "Cinematic silhouette" },
  { src: "https://images.unsplash.com/photo-1542038784456-1ea8e935640e?w=1200&q=80", category: "Cinematic", alt: "Cinematic dance" },
];
