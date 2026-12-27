/**
 * Optional Google Sign-In powered by Firebase Authentication (Web SDK v10+).
 * - Reads public client config strictly from Vite env vars (VITE_FIREBASE_*).
 * - Zero fake auth or hardcoded placeholder credentials.
 * - Gracefully reports unconfigured status until a real Firebase project is linked.
 * - MoneyWise continues working 100% locally in Guest mode even when unconfigured.
 */

export interface AuthUserProfile {
  uid: string;
  displayName: string;
  email: string;
  photoURL: string | null;
}

export interface FirebaseClientConfig {
  apiKey: string;
  authDomain: string;
  projectId: string;
  appId: string;
}

export function getFirebaseClientConfig(): FirebaseClientConfig | null {
  const apiKey = import.meta.env.VITE_FIREBASE_API_KEY?.trim() || '';
  const authDomain = import.meta.env.VITE_FIREBASE_AUTH_DOMAIN?.trim() || '';
  const projectId = import.meta.env.VITE_FIREBASE_PROJECT_ID?.trim() || '';
  const appId = import.meta.env.VITE_FIREBASE_APP_ID?.trim() || '';

  if (!apiKey || !authDomain || !projectId || !appId) {
    return null;
  }

  return { apiKey, authDomain, projectId, appId };
}

export function isGoogleAuthConfigured(): boolean {
  return getFirebaseClientConfig() !== null;
}

type FirebaseAuthRuntime = {
  auth: import('firebase/auth').Auth;
  GoogleAuthProvider: typeof import('firebase/auth').GoogleAuthProvider;
  signInWithPopup: typeof import('firebase/auth').signInWithPopup;
  signOut: typeof import('firebase/auth').signOut;
  onAuthStateChanged: typeof import('firebase/auth').onAuthStateChanged;
};

let runtimePromise: Promise<FirebaseAuthRuntime | null> | null = null;

async function loadFirebaseAuthRuntime(): Promise<FirebaseAuthRuntime | null> {
  const config = getFirebaseClientConfig();
  if (!config) return null;

  if (!runtimePromise) {
    runtimePromise = (async () => {
      try {
        const [{ initializeApp, getApps }, authMod] = await Promise.all([
          import('firebase/app'),
          import('firebase/auth'),
        ]);
        const app = getApps().length > 0 ? getApps()[0] : initializeApp(config);
        const auth = authMod.getAuth(app);
        return {
          auth,
          GoogleAuthProvider: authMod.GoogleAuthProvider,
          signInWithPopup: authMod.signInWithPopup,
          signOut: authMod.signOut,
          onAuthStateChanged: authMod.onAuthStateChanged,
        };
      } catch {
        runtimePromise = null;
        return null;
      }
    })();
  }
  return runtimePromise;
}

function toUserProfile(user: import('firebase/auth').User | null): AuthUserProfile | null {
  if (!user) return null;
  return {
    uid: user.uid,
    displayName: user.displayName || user.email?.split('@')[0] || 'Google User',
    email: user.email || '',
    photoURL: user.photoURL || null,
  };
}

export async function subscribeToAuthState(
  onChange: (user: AuthUserProfile | null) => void
): Promise<() => void> {
  const runtime = await loadFirebaseAuthRuntime();
  if (!runtime) {
    onChange(null);
    return () => {};
  }
  return runtime.onAuthStateChanged(runtime.auth, (user) => {
    onChange(toUserProfile(user));
  });
}

export async function signInWithGooglePopup(): Promise<
  | { ok: true; user: AuthUserProfile }
  | { ok: false; error: string }
> {
  const runtime = await loadFirebaseAuthRuntime();
  if (!runtime) {
    return {
      ok: false,
      error:
        'Google Sign-In is not connected to a Firebase project yet. Configure VITE_FIREBASE_* environment variables to enable it.',
    };
  }

  try {
    const provider = new runtime.GoogleAuthProvider();
    provider.setCustomParameters({ prompt: 'select_account' });
    const credential = await runtime.signInWithPopup(runtime.auth, provider);
    const profile = toUserProfile(credential.user);
    if (!profile) {
      return { ok: false, error: 'Google sign-in returned no user profile.' };
    }
    return { ok: true, user: profile };
  } catch (err) {
    const code =
      typeof err === 'object' && err !== null && 'code' in err
        ? String((err as { code: unknown }).code)
        : '';
    if (code === 'auth/popup-closed-by-user') {
      return { ok: false, error: 'Sign-in popup was closed before completing.' };
    }
    if (code === 'auth/unauthorized-domain') {
      return {
        ok: false,
        error:
          'This domain is not yet authorized in Firebase Authentication settings.',
      };
    }
    return {
      ok: false,
      error: 'Google Sign-In failed. Please try again.',
    };
  }
}

export async function signOutFromGoogle(): Promise<void> {
  const runtime = await loadFirebaseAuthRuntime();
  if (!runtime) return;
  try {
    await runtime.signOut(runtime.auth);
  } catch {
    // Ignore sign-out errors
  }
}
