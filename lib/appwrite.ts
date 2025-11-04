import * as Linking from "expo-linking";
import * as WebBrowser from "expo-web-browser";
import { Account, Avatars, Client, OAuthProvider } from "react-native-appwrite";

const config = {
  endpoint: process.env.EXPO_PUBLIC_APPWRITE_ENDPOINT,
  projectId: process.env.EXPO_PUBLIC_APPWRITE_PROJECT_ID,
  platform: "com.realstate.app",
};

const client = new Client()
  .setEndpoint(config.endpoint!)
  .setProject(config.projectId!)
  .setPlatform(config.platform);

export const avatar = new Avatars(client);
export const account = new Account(client);

export const login = async () => {
  try {
    const redirectUri = Linking.createURL("/");

    const response = account.createOAuth2Token(
      OAuthProvider.Google,
      redirectUri,
      redirectUri
    );

    if (!response) {
      console.error("No OAuth URL returned from Appwrite");
    }

    const result = await WebBrowser.openAuthSessionAsync(
      response.toString(),
      redirectUri
    );

    if (result.type === "success" && result.url) {
      const url = new URL(result.url);

      const secret = url.searchParams.get("secret");
      const userId = url.searchParams.get("userId");

      await account.createSession(userId!, secret!);

      return true;
    }
  } catch (error) {
    console.error(error);
    return false;
  }
};

export const logout = async () => {
  try {
    await account.deleteSession("current");
    return true;
  } catch (error) {
    console.error(error);
    return false;
  }
};

export async function getCurrentUser() {
  try {
    const result = await account.get();

    if (result.$id) {
      const userAvatar = avatar.getInitialsURL(result.name);

      return {
        ...result,
        avatar: userAvatar.toString(),
      };
    }

    return null;
  } catch (error) {
    console.log(error);
    return null;
  }
}
