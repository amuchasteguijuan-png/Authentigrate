import { notFound } from "next/navigation";
import { BookingFlow } from "@/components/booking/BookingFlow";
import { NAVIGATORS, NAVIGATOR_BY_ID } from "@/data/navigators";

export function generateStaticParams() {
  return NAVIGATORS.map((n) => ({ id: n.id }));
}

export default function BookingPage({
  params,
  searchParams,
}: {
  params: { id: string };
  searchParams: { slot?: string };
}) {
  const navigator = NAVIGATOR_BY_ID[params.id];
  if (!navigator) notFound();
  return (
    <BookingFlow navigator={navigator} initialSlotId={searchParams.slot} />
  );
}
