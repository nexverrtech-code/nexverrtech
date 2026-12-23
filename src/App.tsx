import { AppRoutes } from '@/routes/AppRoutes';

/** Everything inside the router. The browser and the static renderer share it. */
export default function App() {
  return <AppRoutes />;
}

/**
 * `v7_startTransition` stays off: page transitions commit navigation
 * synchronously inside a View Transition, which a React transition would defer.
 */
export const routerFuture = { v7_startTransition: false, v7_relativeSplatPath: true };
