export const navigation = [
  { href: "/", label: "Home" },
  { href: "/experience", label: "Experience" },
  { href: "/developer-education", label: "Developer Education" },
  { href: "/launches", label: "Launches" },
  { href: "/social-content", label: "Social Content" },
  { href: "/meetups", label: "Community & Events" },
  { href: "/contact", label: "Contact" },
] as const;

export const publicRoutes = [
  ...navigation.map((item) => item.href),
  "/404",
] as const;
