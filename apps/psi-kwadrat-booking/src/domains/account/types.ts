export type UserProfile = {
  firstName: string;
  lastName: string;
  phone: string;
};

export type MeResponse = {
  user: {
    uid: string;
    email: string | null;
    profile: UserProfile | null;
  };
};
