import type { ReactNode } from "react";

type ContainerProps = {
  children: ReactNode;
  className?: string;
};

/** Centers content at the design's 1296px content width with 72px side gutters on desktop. */
export function Container({ children, className = "" }: ContainerProps) {
  return (
    <div
      className={`mx-auto w-full max-w-[1440px] px-5 sm:px-10 xl:px-[72px] ${className}`}
    >
      {children}
    </div>
  );
}
