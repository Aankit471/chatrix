export const siteConfig = {
  name: "Chatrix",
  tagline: "Connect Beyond Borders",
  description:
    "Chatrix is a modern messaging platform built for seamless global communication.",
  url: process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000",
  links: {
    login: "/login",
    signup: "/signup",
  },
} as const;
