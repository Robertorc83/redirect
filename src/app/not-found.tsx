import { SiteLayout } from "@/presentation/components/templates/site-layout";

import NotFound from "./(site)/not-found";

/** Addresses that match no route render outside the (site) layout, so add it here. */
export default function UnmatchedRoute() {
  return (
    <SiteLayout>
      <NotFound />
    </SiteLayout>
  );
}
