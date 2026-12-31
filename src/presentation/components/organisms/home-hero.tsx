import { ButtonLink } from "@/presentation/components/atoms/button";
import { Container } from "@/presentation/components/atoms/container";
import { Heading } from "@/presentation/components/atoms/heading";
import { WheelIllustration } from "@/presentation/components/atoms/wheel-illustration";

/** The wheel runs under the header and under whatever follows, so the next section needs `relative z-10`. */
export function HomeHero() {
  return (
    <section>
      <Container className="relative pt-10 pb-60 md:pt-20 md:pb-8">
        <WheelIllustration className="pointer-events-none absolute top-[23rem] -right-36 size-[35rem] max-w-none md:top-2 md:right-auto md:left-[31rem] md:size-[45rem] xl:-top-24 xl:left-[36rem] xl:size-[61rem]" />
        <div className="relative z-10 flex flex-col items-start gap-5 md:max-w-[30rem] md:gap-6 xl:max-w-[37.5rem]">
          <Heading as="h1" size="xl">
            Come and get your hands muddy
          </Heading>
          <p className="max-w-[23em] text-lg md:text-xl">
            Small pottery workshops for first-timers and for people who already throw. Or take home
            something we made.
          </p>
          <div className="flex flex-wrap gap-3">
            <ButtonLink href="/workshops">Find a workshop</ButtonLink>
            <ButtonLink href="/products" variant="outline">
              Shop the pots
            </ButtonLink>
          </div>
        </div>
      </Container>
    </section>
  );
}
