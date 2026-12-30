import Image from "next/image";
import { ImageIcon } from "lucide-react";
import { Reveal } from "./motion";

export function DetailSection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="border-t border-line py-10">
      <Reveal>
        <h2 className="mb-5 font-display text-2xl font-bold">{title}</h2>
        {children}
      </Reveal>
    </section>
  );
}

export function Text({ value }: { value: string }) {
  return <p className="max-w-2xl whitespace-pre-line text-muted">{value || "To be added"}</p>;
}

export function Gallery({ label, images }: { label: string; images: string[] }) {
  return (
    <div className="mt-6">
      <h3 className="mb-3 font-medium">{label}</h3>
      {images.length ? (
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {images.map((src, i) => (
            <li key={src}>
              <a href={src} target="_blank" rel="noreferrer" className="relative block aspect-[4/3] overflow-hidden rounded-lg border border-line bg-panel">
                <Image src={src} alt={`${label} ${i + 1}`} fill sizes="(max-width: 640px) 100vw, 340px" className="object-contain" />
              </a>
            </li>
          ))}
        </ul>
      ) : (
        <div className="grid min-h-32 place-items-center rounded-lg border border-dashed border-line text-sm text-muted">
          <span className="flex items-center gap-2"><ImageIcon size={16} aria-hidden /> Images coming soon</span>
        </div>
      )}
    </div>
  );
}
