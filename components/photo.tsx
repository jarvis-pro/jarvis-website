import Image from "next/image"

import type { PhotoSlot } from "@/lib/site"
import { cn } from "@/lib/utils"

type PhotoProps = {
  slot: PhotoSlot
  sizes: string
  priority?: boolean
  className?: string
}

/**
 * 照片位：有 src 时渲染 next/image，否则渲染按画幅比例占位的编号块。
 */
export function Photo({ slot, sizes, priority, className }: PhotoProps) {
  return (
    <div
      className={cn("relative overflow-hidden bg-muted", className)}
      style={{ aspectRatio: slot.ratio }}
    >
      {slot.src ? (
        <Image
          src={slot.src}
          alt={slot.alt}
          fill
          sizes={sizes}
          preload={priority}
          className="object-cover"
        />
      ) : (
        <div
          role="img"
          aria-label={`占位图：${slot.alt}`}
          className="absolute inset-0 flex flex-col justify-between p-3 font-mono text-[0.625rem] tracking-widest text-muted-foreground/70 uppercase"
        >
          <span>{slot.id}</span>
          <span className="self-end">{slot.ratio.replace("/", ":")}</span>
        </div>
      )}
    </div>
  )
}
