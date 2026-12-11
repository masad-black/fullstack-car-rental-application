import Image from "next/image";
import bookingPhoto from "@/assets/contact/booking-photo.png";
import { BookingForm } from "@/shared/booking";
import { Container } from "@/shared/ui/Container";

export function BookingSection() {
  return (
    <Container className="flex flex-col gap-6 py-[60px] xl:flex-row xl:items-stretch">
      <BookingForm variant="brand" />
      <div className="relative min-h-[260px] overflow-hidden rounded-[20px] sm:min-h-[400px] xl:min-h-[503px] xl:flex-1">
        <Image
          src={bookingPhoto}
          alt="Blue car parked on a city street"
          fill
          sizes="(min-width: 1280px) 856px, 90vw"
          className="object-cover"
        />
      </div>
    </Container>
  );
}
