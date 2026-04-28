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
    hero: "https://images.unsplash.com/photo-1519741497674-611481863552?w=1600&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1606800052052-a08af7148866?w=1000&q=80",
      "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=1000&q=80",
      "https://images.unsplash.com/photo-1583939003579-730e3918a45a?w=1000&q=80",
      "https://images.unsplash.com/photo-1525772764200-be829a350797?w=1000&q=80",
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
    hero: "https://images.unsplash.com/photo-1519689680058-324335c77eba?w=1600&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1519689680058-324335c77eba?w=1000&q=80",
      "https://images.unsplash.com/photo-1555252333-9f8e92e65df9?w=1000&q=80",
      "https://images.unsplash.com/photo-1544776193-0dd5b6f63d4d?w=1000&q=80",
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
    hero: "https://images.unsplash.com/photo-1604608672516-f1b9b1d1eaa1?w=1600&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1604608672516-f1b9b1d1eaa1?w=1000&q=80",
      "https://images.unsplash.com/photo-1583391733956-6c78276477e2?w=1000&q=80",
      "https://images.unsplash.com/photo-1610890716171-6b1bb98ffd09?w=1000&q=80",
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
    hero: "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=1600&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=1000&q=80",
      "https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?w=1000&q=80",
      "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=1000&q=80",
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
    hero: "https://images.unsplash.com/photo-1505691938895-1758d7feb511?w=1600&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1505691938895-1758d7feb511?w=1000&q=80",
      "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=1000&q=80",
      "https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=1000&q=80",
    ],
  },
];

export const getService = (slug: string) =>
  services.find((s) => s.slug === slug);
