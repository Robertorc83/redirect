import { ButtonLink } from "@/presentation/components/atoms/button";
import { ListingTemplate } from "@/presentation/components/templates/listing-template";

export default function NotFound() {
  return (
    <ListingTemplate title="Page not found" description="This page doesn't exist or has moved.">
      <ButtonLink href="/">Go to the home page</ButtonLink>
    </ListingTemplate>
  );
}
