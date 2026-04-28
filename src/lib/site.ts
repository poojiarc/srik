export const SITE = {
  name: "Sri Kanth Photo Studio",
  tagline: "Capturing Moments, Creating Memories",
  phone: "8978104144",
  phoneIntl: "+918978104144",
  whatsapp: "918978104144",
  email: "srikanthdigitalsrepalle@gmail.com",
  address: {
    line1: "Opposite Rajasree Nut Powder, Vegetable Market Backside",
    line2: "Sonti Vari Street, 6th Ward",
    city: "Repalle",
    pin: "522265",
  },
  socials: {
    instagram1: "https://www.instagram.com/sdsrikanth144",
    instagram2: "https://www.instagram.com/srikanthphotostudio9",
    youtube: "https://www.youtube.com/channel/UCIKGGhU3YisKMrWj_qlheSQ",
    facebook: "https://www.facebook.com/",
  },
};

export const waLink = (text?: string) =>
  `https://wa.me/${SITE.whatsapp}${text ? `?text=${encodeURIComponent(text)}` : ""}`;
