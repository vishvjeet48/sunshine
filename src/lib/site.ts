export const SITE = {
  phone: "+91 85529 29660",
  phoneRaw: "+918552929660",
  whatsapp: "https://wa.me/918552929660",
  mapsQuery:
    "Sunshine Motor Driving School, Kushal Sagar Plaza, Somwar Peth, Pune, Maharashtra 411011",
  get directionsUrl() {
    return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
      this.mapsQuery,
    )}`;
  },
  get mapEmbed() {
    return `https://www.google.com/maps?q=${encodeURIComponent(
      this.mapsQuery,
    )}&output=embed`;
  },
};
