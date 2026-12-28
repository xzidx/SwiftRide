import BookingFlow from "@/components/booking/BookingFlow";

export const instant = false;

export default async function PassengerDetailsPage({ params }: PageProps<"/customer/trips/[tripId]/passengers">) {
  const { tripId } = await params;
  return <BookingFlow step="passengers" tripId={tripId} />;
}
