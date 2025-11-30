import { Redirect } from 'expo-router';

export default function Index() {
  // TODO: Check authentication status
  // For now, redirect to auth flow
  return <Redirect href="/(auth)/splash" />;
}

