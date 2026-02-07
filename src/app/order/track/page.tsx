import { TrackForm } from "@/components/TrackForm";

export default function OrderTrackPage({
  searchParams
}: {
  searchParams?: { token?: string; orderNo?: string };
}) {
  return <TrackForm initialToken={searchParams?.token} initialOrderNo={searchParams?.orderNo} />;
}

