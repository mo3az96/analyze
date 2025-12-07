import { Suspense, type ReactNode } from "react";
import { Loading } from "@/components";

type SuspenseWrapperProps = {
  children: ReactNode;
};

export default function SuspenseWrapper({ children }: SuspenseWrapperProps) {
  return <Suspense fallback={<Loading />}>{children}</Suspense>;
}
