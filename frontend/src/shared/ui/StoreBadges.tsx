import Image from "next/image";
import { PLACEHOLDER_HREF } from "@/shared/utils/links";
import appStoreIcon from "@/assets/store/app-store.svg";
import googlePlayIcon from "@/assets/store/google-play.svg";
import appStoreFooterIcon from "@/assets/store/app-store-footer.svg";
import googlePlayFooterIcon from "@/assets/store/google-play-footer.svg";
import appStoreLightIcon from "@/assets/store/app-store-light.svg";
import googlePlayLightIcon from "@/assets/store/google-play-light.svg";

type StoreBadgesProps = {
  /** `promo` and `footer` are black badges; `light` is the white badge used on purple banners. */
  variant: "promo" | "footer" | "light";
  className?: string;
};

const badgeSizes = {
  promo: {
    appStore: { src: appStoreIcon, width: 173.077 },
    googlePlay: { src: googlePlayIcon, width: 138.462 },
  },
  footer: {
    appStore: { src: appStoreFooterIcon, width: 171.429 },
    googlePlay: { src: googlePlayFooterIcon, width: 137.143 },
  },
  light: {
    appStore: { src: appStoreLightIcon, width: 171.429 },
    googlePlay: { src: googlePlayLightIcon, width: 137.143 },
  },
} as const;

/** App Store and Google Play badges. Both render 50px tall, as in the design. */
export function StoreBadges({ variant, className = "" }: StoreBadgesProps) {
  const { appStore, googlePlay } = badgeSizes[variant];

  return (
    <div className={`flex ${className}`}>
      <a
        // href={PLACEHOLDER_HREF}
        aria-label="Download on the App Store"
        className="shrink-0"
      >
        <Image src={appStore.src} alt="" width={appStore.width} height={50} />
      </a>
      <a
        // href={PLACEHOLDER_HREF}
        aria-label="Get it on Google Play"
        className="flex h-[50px] shrink-0 items-center justify-center"
        style={{ width: appStore.width }}
      >
        {/* The Google Play layer is stored at 40px and mirrored in the design file; this restores it at 50px. */}
        <Image
          src={googlePlay.src}
          alt=""
          width={googlePlay.width}
          height={40}
          className="max-w-none scale-x-125 -scale-y-125"
        />
      </a>
    </div>
  );
}
