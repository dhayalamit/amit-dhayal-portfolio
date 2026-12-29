"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { Expand, X } from "lucide-react";

type Shot = { src: string; alt: string; caption: string };

export function ProjectGallery({ shots }: { shots: Shot[] }) {
  const [index, select] = useState(0);
  const dialog = useRef<HTMLDialogElement>(null);
  const shot = shots[index];
  const controls = (
    <div className="flex flex-wrap items-center gap-1 p-2">
      {shots.map((item, i) => (
        <button key={item.src} type="button" aria-pressed={i === index}
          className="rounded-lg px-3 py-3 text-xs font-medium text-stone-300 hover:text-white aria-pressed:bg-amber-200 aria-pressed:text-black"
          onClick={() => select(i)}>{item.caption}</button>
      ))}
    </div>
  );

  return (
    <div className="overflow-hidden rounded-2xl border border-amber-200/25 bg-[#15100e] shadow-2xl">
      <button type="button" className="group relative block aspect-video w-full cursor-zoom-in"
        aria-label={`Enlarge ${shot.caption}`} onClick={() => dialog.current?.showModal()}>
        <Image src={shot.src} alt={shot.alt} fill sizes="(max-width: 768px) 100vw, 1080px" className="object-contain" />
        <span className="absolute bottom-2 right-2 rounded-lg bg-black/80 p-2 text-white group-hover:text-amber-200"><Expand size={17}/></span>
      </button>
      {controls}
      <dialog ref={dialog} aria-label="TRIO screenshots" data-lenis-prevent=""
        className="fixed inset-0 m-auto w-[95vw] rounded-xl bg-[#15100e] text-white backdrop:bg-black/90"
        onClick={e => {if (e.target === e.currentTarget) dialog.current?.close()}}>
        <div className="flex items-center justify-between">
          {controls}
          <button type="button" aria-label="Close gallery" className="p-3" onClick={() => dialog.current?.close()}><X /></button>
        </div>
        <a href={shot.src} target="_blank" rel="noopener noreferrer" aria-label="Open full resolution in new tab">
          <Image width={1800} height={1020} src={shot.src} alt={shot.alt} unoptimized className="max-h-[78dvh] w-full object-contain"/>
        </a>
      </dialog>
    </div>
  );
}
