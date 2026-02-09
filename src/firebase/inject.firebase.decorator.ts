import { Inject } from '@nestjs/common';

export const firebaseStorageToken = 'FIREBASE_STORAGE_TOKEN';
export const InjectFirebaseStorage = () => {
  return Inject(firebaseStorageToken);
};

export const firebaseFirestoreToken = 'FIRABASE_FIRESTORE_TOKEN';
export const InjectFirebaseFirestore = () => Inject(firebaseFirestoreToken);

export const firebaseAuthToken = 'FIREBASE_AUTH_TOKEN';
export const InjectFirebaseAuth = () => Inject(firebaseAuthToken);
