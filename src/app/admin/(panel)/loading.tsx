import { Container } from "@/presentation/components/atoms/container";

export default function Loading() {
  return (
    <Container className="py-10">
      <p role="status">Loading…</p>
    </Container>
  );
}
