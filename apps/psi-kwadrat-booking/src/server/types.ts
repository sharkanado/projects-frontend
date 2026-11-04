export type AuthedUser = {
  uid: string;
  email: string | null;
  /** Firebase custom claim `admin`, set with `pnpm set-admin <email>`. */
  admin: boolean;
};

export type UserProfile = {
  uid: string;
  email: string | null;
  firstName: string;
  lastName: string;
  phone: string;
  /** When the user accepted the regulamin at signup (proof of acceptance). */
  termsAcceptedAt: FirebaseFirestore.FieldValue;
  createdAt: FirebaseFirestore.FieldValue;
};
