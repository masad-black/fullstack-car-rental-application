import Image from "next/image";
import playButtonIcon from "@/assets/about/play-button.svg";
import videoCoverImage from "@/assets/about/video-cover.png";
import { Container } from "@/shared/ui/Container";

/** The cover image of the brand video. There is no video file yet, so the play button is decoration only. */
export function VideoCover() {
  return (
    <Container className="pt-[60px]">
      <div className="relative flex aspect-[1296/600] items-center justify-center overflow-hidden rounded-[20px]">
        <Image
          src={videoCoverImage}
          alt="Smiling driver behind the wheel"
          fill
          sizes="(min-width: 1440px) 1296px, 90vw"
          className="object-cover"
        />
        <Image src={playButtonIcon} alt="" width={80} height={80} className="relative size-12 sm:size-20" />
      </div>
    </Container>
  );
}
