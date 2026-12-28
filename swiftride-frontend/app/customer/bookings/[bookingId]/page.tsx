import BookingFlow from "@/components/booking/BookingFlow";

export const instant = false;

export default async function ConfirmationPage({ params }: PageProps<"/customer/bookings/[bookingId]">) {
  const { bookingId } = await params;
  return <BookingFlow step="confirmation" bookingId={bookingId} />;
}
