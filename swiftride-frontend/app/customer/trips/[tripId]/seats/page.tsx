import BookingFlow from "@/components/booking/BookingFlow";

export const instant = false;

export default async function SelectSeatPage({ params }: PageProps<"/customer/trips/[tripId]/seats">) {
  const { tripId } = await params;
  return <BookingFlow step="seats" tripId={tripId} />;
}
