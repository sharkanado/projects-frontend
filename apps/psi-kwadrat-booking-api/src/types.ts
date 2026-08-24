export type AuthedUser = {
  uid: string;
  email: string | null;
};

export type UserProfile = {
  uid: string;
  email: string | null;
  firstName: string;
  lastName: string;
  phone: string;
  createdAt: FirebaseFirestore.FieldValue;
};
