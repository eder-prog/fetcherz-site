import Image from "next/image"
import { cn } from "@/lib/utils"

interface LogoProps {
  className?: string
  collapsed?: boolean
  wordmarkClassName?: string
  priority?: boolean
}

export function Logo({
  className,
  collapsed = false,
  wordmarkClassName = "text-xl",
  priority = false,
}: LogoProps) {
  return (
    <span className={cn("flex items-center", className)}>
      <Image
        src="/fetcherz-mark.png"
        alt="Fetcherz"
        width={96}
        height={96}
        priority={priority}
        className="h-full w-auto"
      />
      <span
        className={cn(
          "overflow-hidden whitespace-nowrap font-semibold tracking-tight text-foreground transition-all duration-300 ease-out",
          wordmarkClassName,
          collapsed ? "ml-0 max-w-0 opacity-0" : "ml-2 max-w-[180px] opacity-100",
        )}
      >
        Fetcherz
      </span>
    </span>
  )
}
