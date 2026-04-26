import { usePathname } from "next/navigation";

export function useClearSearchParams() {
  const pathname = usePathname();

  return () => {
    window.history.replaceState(null, "", pathname);
  };
}
