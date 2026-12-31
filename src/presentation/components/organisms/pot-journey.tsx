import { Container } from "@/presentation/components/atoms/container";
import { Heading } from "@/presentation/components/atoms/heading";
import {
  VesselIllustration,
  type VesselColors,
  type VesselShape,
} from "@/presentation/components/atoms/vessel-illustration";

interface Step {
  title: string;
  text: string;
  vessel: VesselColors & { shape: VesselShape };
}

const steps: Step[] = [
  {
    title: "Make",
    text: "Shape your pot with a tutor beside you.",
    vessel: { shape: "bowl", clay: "#c97b63", glaze: "#c97b63", shade: "#7e4232" },
  },
  {
    title: "We fire",
    text: "It dries, then goes through the kiln twice.",
    vessel: { shape: "jar", clay: "#e9d3be", glaze: "#e8604a", shade: "#8f2e1f" },
  },
  {
    title: "Collect",
    text: "Pick it up from the studio when it is ready.",
    vessel: { shape: "mug", clay: "#e9d3be", glaze: "#0f5b43", shade: "#08382a" },
  },
];

export function PotJourney() {
  return (
    <section className="bg-accent text-accent-foreground">
      <Container className="grid gap-9 py-12 md:grid-cols-3 md:py-16 xl:grid-cols-[1.1fr_repeat(3,1fr)]">
        <Heading size="md" className="md:col-span-3 xl:col-span-1">
          What happens to your pot
        </Heading>
        {steps.map(({ title, text, vessel }) => (
          <div key={title}>
            <VesselIllustration {...vessel} className="-ml-4 h-36" />
            <Heading as="h3" size="sm" className="mt-3 mb-1.5">
              {title}
            </Heading>
            <p>{text}</p>
          </div>
        ))}
      </Container>
    </section>
  );
}
