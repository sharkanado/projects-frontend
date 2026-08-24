export type FirebaseStatus = {
  configured: boolean;
  projectId: string | null;
  error: string | null;
};

export type HealthResponse = {
  ok: boolean;
  service: string;
  firebase: FirebaseStatus;
};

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
