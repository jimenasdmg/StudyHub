import { GoogleSignin } from "@react-native-google-signin/google-signin";
import { configureGoogle } from "./googleService.android";

export async function signIn() {
  try {
    configureGoogle();
    await GoogleSignin.hasPlayServices({ showPlayServicesUpdateDialog: true });

    try {
      const hasPrev = await GoogleSignin.hasPreviousSignIn();

      if (hasPrev) {
        await GoogleSignin.signOut();
      }
    } catch (e) {
      console.log("[GoogleSignIn][android] clear previous session error:", e);
    }

    const userInfo = await GoogleSignin.signIn();
    const tokens = await GoogleSignin.getTokens();

    return tokens.idToken || userInfo.idToken;
  } catch (error) {
    console.log("[GoogleSignIn][android] error:", error);
    throw error;
  }
}

export default { signIn };
