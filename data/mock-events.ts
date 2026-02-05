import { Event } from "@/types/event";

export const mockEvents: Event[] = [
  {
    id: "1",
    name: "Summer Music Festival 2026",
    description:
      "Join us for an unforgettable weekend of live music featuring top artists from around the world. Food trucks, art installations, and camping available.",
    photo: "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=800",
    organizer: {
      name: "Global Events Co.",
      image:
        "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100",
    },
    participantCount: 1250,
    verified: true,
    createdAt: new Date("2026-02-01"),
    location: {
      city: "Los Angeles",
      country: "USA",
    },
  },
  {
    id: "2",
    name: "Tech Conference 2026",
    description:
      "A three-day conference featuring the latest in technology, AI, and innovation. Network with industry leaders and attend hands-on workshops.",
    photo: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800",
    organizer: {
      name: "TechWorld",
      image:
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100",
    },
    participantCount: 850,
    verified: true,
    createdAt: new Date("2026-01-28"),
    location: {
      city: "San Francisco",
      country: "USA",
    },
  },
  {
    id: "3",
    name: "Community Art Exhibition",
    description:
      "Local artists showcase their work in this month-long exhibition. Meet the artists, purchase original pieces, and enjoy live performances.",
    photo: "https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?w=800",
    organizer: {
      name: "Sarah Martinez",
    },
    participantCount: 320,
    verified: false,
    createdAt: new Date("2026-02-03"),
    location: {
      city: "Austin",
      country: "USA",
    },
  },
  {
    id: "4",
    name: "Marathon for Charity",
    description:
      "Run for a cause! All proceeds go to local children's hospitals. 5K, 10K, and full marathon options available for all skill levels.",
    photo: "https://images.unsplash.com/photo-1452626038306-9aae5e071dd3?w=800",
    organizer: {
      name: "RunForGood Organization",
      image:
        "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100",
    },
    participantCount: 2100,
    verified: true,
    createdAt: new Date("2026-01-25"),
    location: {
      city: "Boston",
      country: "USA",
    },
  },
  {
    id: "5",
    name: "Food & Wine Tasting",
    description:
      "Explore exquisite flavors from award-winning chefs and vineyards. A culinary journey featuring live cooking demos and wine pairing sessions.",
    photo: "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=800",
    organizer: {
      name: "Culinary Experiences Inc.",
      image:
        "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100",
    },
    participantCount: 450,
    verified: true,
    createdAt: new Date("2026-02-04"),
    location: {
      city: "Napa Valley",
      country: "USA",
    },
  },
  {
    id: "6",
    name: "Startup Networking Night",
    description:
      "Connect with entrepreneurs, investors, and innovators. Pitch your ideas, find co-founders, and discover investment opportunities.",
    photo: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=800",
    organizer: {
      name: "James Chen",
      image:
        "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100",
    },
    participantCount: 180,
    verified: false,
    createdAt: new Date("2026-02-02"),
    location: {
      city: "New York",
      country: "USA",
    },
  },
  {
    id: "7",
    name: "Yoga & Wellness Retreat",
    description:
      "A weekend of mindfulness, meditation, and yoga in a serene mountain setting. All levels welcome. Includes healthy meals and accommodations.",
    photo: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=800",
    organizer: {
      name: "Zen Retreats",
    },
    participantCount: 95,
    verified: true,
    createdAt: new Date("2026-01-30"),
    location: {
      city: "Sedona",
      country: "USA",
    },
  },
  {
    id: "8",
    name: "Gaming Championship",
    description:
      "The biggest esports tournament of the year! Watch professional teams compete for the grand prize. Meet & greet with your favorite gamers.",
    photo: "https://images.unsplash.com/photo-1542751371-adc38448a05e?w=800",
    organizer: {
      name: "ESports League",
      image:
        "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100",
    },
    participantCount: 3500,
    verified: true,
    createdAt: new Date("2026-01-20"),
    location: {
      city: "Las Vegas",
      country: "USA",
    },
  },
];
