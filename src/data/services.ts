export type Service = {
  slug: string;
  title: string;
  short: string;
  description: string;
  includes: string[];
  hero: string;
  gallery: string[];
};

export const services: Service[] = [
  {
    slug: "wedding",
    title: "Wedding Photography & Videography",
    short:
      "Traditional and cinematic wedding coverage that captures every emotion.",
    description:
      "We specialize in both traditional and cinematic wedding photography, capturing every emotion and moment beautifully — from sacred rituals to candid expressions and grand celebrations.",
    includes: [
      "Pre-wedding shoots",
      "Full wedding day coverage",
      "Cinematic highlight video",
      "Premium album design",
      "Drone & candid coverage",
    ],
    hero: "https://images.unsplash.com/photo-1519741497674-611481863552?w=1600&q=80&auto=format&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1606800052052-a08af7148866?w=1200&q=80&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=1200&q=80&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1525772764200-be829a350797?w=1200&q=80&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=1200&q=80&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1591604466107-ec97de577aff?w=1200&q=80&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1465495976277-4387d4b0e4a6?w=1200&q=80&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=1200&q=80&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1537633552985-df8429e8048b?w=1200&q=80&auto=format&fit=crop",
    ],
  },
  {
    slug: "baby-shoot",
    title: "Baby Shoot",
    short: "Creative and safe sessions for your little one's cutest moments.",
    description:
      "Capture your baby's cutest moments with our creative and safe baby photography sessions. Themed setups, gentle lighting, and patient direction make every frame magical.",
    includes: [
      "Newborn poses",
      "Themed setups & props",
      "Family portraits",
      "Edited digital album",
    ],
    hero: "https://images.unsplash.com/photo-1519689680058-324335c77eba?w=1600&q=80&auto=format&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1519689680058-324335c77eba?w=1200&q=80&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1555252333-9f8e92e65df9?w=1200&q=80&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1492725764893-90b379c2b6e7?w=1200&q=80&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1546015720-b8b30df5aa27?w=1200&q=80&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1607513746994-51f730a44832?w=1200&q=80&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?w=1200&q=80&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?w=1200&q=80&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1566004100631-35d015d6a491?w=1200&q=80&auto=format&fit=crop",
    ],
  },
  {
    slug: "puberty",
    title: "Puberty Functions",
    short: "Traditional puberty ceremonies captured with cultural elegance.",
    description:
      "We capture traditional puberty ceremonies with elegance and cultural richness — preserving every ritual, blessing, and joyful moment with your loved ones.",
    includes: [
      "Full ritual coverage",
      "Family group portraits",
      "Candid moments",
      "Decorative & detail shots",
    ],
    hero: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=1600&q=80&auto=format&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=1200&q=80&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1583391265740-916a01ae1cd0?w=1200&q=80&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1600100397672-554ecdf7eaaa?w=1200&q=80&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1597157639073-69284dc0fdaf?w=1200&q=80&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1595407753234-0882f1e77954?w=1200&q=80&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1604423481648-3e0c1b6e6f97?w=1200&q=80&auto=format&fit=crop",
    ],
  },
  {
    slug: "birthday",
    title: "Birthday Events",
    short: "From kids to milestones — fun, joy and celebration in every frame.",
    description:
      "From a child's first birthday to milestone celebrations, we capture fun, laughter and joy with vibrant, beautifully composed photographs.",
    includes: [
      "Theme & decor coverage",
      "Cake-cutting moments",
      "Guest candids",
      "Highlights reel",
    ],
    hero: "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=1600&q=80&auto=format&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=1200&q=80&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?w=1200&q=80&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=1200&q=80&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1558636508-e0db3814bd1d?w=1200&q=80&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1527529482837-4698179dc6ce?w=1200&q=80&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1542038784456-1ea8e935640e?w=1200&q=80&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1481162854517-d9e353af153d?w=1200&q=80&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1496337589254-7e19d01cec44?w=1200&q=80&auto=format&fit=crop",
    ],
  },
  {
    slug: "housewarming",
    title: "Housewarming Ceremony",
    short: "Preserve the memories of your new beginnings beautifully.",
    description:
      "Preserve the memories of your new beginnings with our professional coverage of housewarming pujas, family gatherings and the joy of stepping into a new home.",
    includes: [
      "Puja ritual coverage",
      "Family portraits",
      "Decor & home detail shots",
      "Candid celebrations",
    ],
    hero: "https://images.unsplash.com/photo-1505691938895-1758d7feb511?w=1600&q=80&auto=format&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1505691938895-1758d7feb511?w=1200&q=80&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=1200&q=80&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=1200&q=80&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1484154218962-a197022b5858?w=1200&q=80&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1513694203232-719a280e022f?w=1200&q=80&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200&q=80&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=1200&q=80&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1567016526105-22da7c13161a?w=1200&q=80&auto=format&fit=crop",
    ],
  },
];

export const getService = (slug: string) =>
  services.find((s) => s.slug === slug);
