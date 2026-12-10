import { AuthView } from "@clerk/expo/native";

export default function SignInScreen() {
  const { handleSocialAuth, lodaingStrategy } = useSocialAuth();
  return <AuthView mode="signInOrUp" />;
}
