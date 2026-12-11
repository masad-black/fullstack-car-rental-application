import Image from "next/image";
import Link from "next/link";
import logoCarIcon from "@/assets/brand/logo-car.svg";

export function Logo() {
  return (
    <Link href="/" className="flex w-[180px] shrink-0 items-center gap-3">
      <Image src={logoCarIcon} alt="" width={48} height={48} />
      <span className="font-inter text-base font-bold">Car Rental</span>
    </Link>
  );
}
