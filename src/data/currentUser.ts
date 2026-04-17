export const CURRENT_USER = {
  id: "me",
  name: "Alex Rivera",
  email: "alex@example.com",
  avatarUrl:
    "https://images.unsplash.com/photo-1633332755192-727a05c4013d?w=400&q=80&auto=format&fit=crop",
  fromCountry: { code: "AR", name: "Argentina", flag: "🇦🇷" },
  livesInCountry: { code: "DE", name: "Germany", flag: "🇩🇪" },
  memberSince: "2026-01-12",
  plan: "Explorer (free)",
  upcomingSessions: [
    {
      id: "s1",
      navigatorId: "n1",
      startsAt: (() => {
        const d = new Date();
        d.setDate(d.getDate() + 3);
        d.setHours(16, 0, 0, 0);
        return d.toISOString();
      })(),
      topic: "Settling into Berlin: rebuilding routines",
    },
  ],
};
