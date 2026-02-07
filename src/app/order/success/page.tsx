import { SuccessCard } from "@/components/SuccessCard";

export default function OrderSuccessPage({
  searchParams
}: {
  searchParams?: { orderNo?: string; token?: string };
}) {
  return <SuccessCard orderNo={searchParams?.orderNo} token={searchParams?.token} />;
}

