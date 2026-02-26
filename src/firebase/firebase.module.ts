import { DynamicModule, Global, Module, Provider } from '@nestjs/common';
import {
  initializeApp,
  applicationDefault,
  type App,
  AppOptions,
} from 'firebase-admin/app';
import {
  firebaseFirestoreToken,
  firebaseStorageToken,
} from './inject.firebase.decorator';
import { Firestore, getFirestore } from 'firebase-admin/firestore';
import { getStorage, Storage } from 'firebase-admin/storage';

@Global()
@Module({})
export class FirebaseModule {
  public static forRoot(): DynamicModule {
    const options: AppOptions = {
      credential: applicationDefault(),
      storageBucket: process.env.FIREBASE_STORAGE_BUCKET,
    };
    const app: App = initializeApp(options);

    const firestoreProvider: Provider<Firestore> = {
      provide: firebaseFirestoreToken,
      useValue: getFirestore(app),
    };

    const storageProvider: Provider<Storage> = {
      provide: firebaseStorageToken,
      useValue: getStorage(app),
    };

    return {
      exports: [firestoreProvider, storageProvider],
      module: FirebaseModule,
      providers: [firestoreProvider, storageProvider],
    };
  }
}
