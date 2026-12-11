import type { ReactNode } from "react";

type ContactItemProps = {
  icon: ReactNode;
  label: string;
  value: string;
  href?: string;
  className?: string;
  /** `large`: 20px text, as in the Contact Us page. */
  size?: "default" | "large";
};

export function ContactItem({
  icon,
  label,
  value,
  href,
  className = "",
  size = "default",
}: ContactItemProps) {
  const content = (
    <>
      {icon}
      <span
        className={`flex flex-col whitespace-nowrap ${size === "large" ? "gap-1.5 text-xl lg:text-lg xl:text-xl leading-[26px]" : "gap-1 text-base leading-5"}`}
      >
        <span>{label}</span>
        <span className="font-semibold">{value}</span>
      </span>
    </>
  );

  const classes = `flex items-center gap-3 ${className}`;

  if (href) {
    return (
      <a href={href} className={`${classes} hover:text-brand`}>
        {content}
      </a>
    );
  }

  return <div className={classes}>{content}</div>;
}
