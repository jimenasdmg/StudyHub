import { GoogleSignin } from "@react-native-google-signin/google-signin";
import { WEB_CLIENT_ID } from "./googleAuth";

export function configureGoogle() {
  try {
    GoogleSignin.configure({
      webClientId: WEB_CLIENT_ID,
      offlineAccess: true,
    });
  } catch (error) {
    console.log("[GoogleService][configure] error:", error);
  }
}

export default configureGoogle;
