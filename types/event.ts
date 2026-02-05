export interface Event {
  id: string;
  name: string;
  description: string;
  photo: string;
  organizer: {
    name: string;
    image?: string;
  };
  participantCount: number;
  verified: boolean;
  createdAt: Date;
  location: {
    city: string;
    country: string;
  };
}

export interface EventFilters {
  searchQuery: string;
  sortBy: "latest" | "oldest";
  minParticipants?: number;
  verifiedOnly: boolean;
}
