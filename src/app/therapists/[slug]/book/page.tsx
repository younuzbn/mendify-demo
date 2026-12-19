import { BookingView, bookingMetadata, bookingStaticParams } from "@/views/booking";

export const dynamicParams = false;
export const generateStaticParams = bookingStaticParams;

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return bookingMetadata(slug);
}

export default async function BookPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return <BookingView slug={slug} />;
}
