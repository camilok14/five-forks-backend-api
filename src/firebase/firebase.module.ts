import { DynamicModule, Global, Module, Provider } from '@nestjs/common';
import {
  initializeApp,
  applicationDefault,
  type App,
  AppOptions,
} from 'firebase-admin/app';
import { firebaseFirestoreToken } from './inject.firebase.decorator';
import { Firestore, getFirestore } from 'firebase-admin/firestore';

@Global()
@Module({})
export class FirebaseModule {
  public static forRoot(): DynamicModule {
    const options: AppOptions = {
      credential: applicationDefault(),
    };
    const app: App = initializeApp(options);

    const firestoreProvider: Provider<Firestore> = {
      provide: firebaseFirestoreToken,
      useValue: getFirestore(app),
    };

    return {
      exports: [firestoreProvider],
      module: FirebaseModule,
      providers: [firestoreProvider],
    };
  }
}
