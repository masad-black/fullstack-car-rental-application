import Image from "next/image";
import checkIcon from "@/assets/icons/specs/check.svg";

export function CarEquipment({ items }: { items: readonly string[] }) {
  return (
    <section aria-labelledby="equipment-title" className="flex flex-col gap-10">
      <h2 id="equipment-title" className="text-2xl lg:text-xl xl:text-2xl font-semibold">
        Car Equipment
      </h2>
      <ul className="grid w-fit grid-flow-col grid-rows-3 gap-x-[60px] gap-y-[17px]">
        {items.map((item) => (
          <li key={item} className="flex items-center gap-4 text-base text-black/60">
            <Image src={checkIcon} alt="" width={24} height={24} />
            {item}
          </li>
        ))}
      </ul>
    </section>
  );
}
