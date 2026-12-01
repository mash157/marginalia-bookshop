import { BOOKS } from "@/data/books";

const STORAGE_KEY = "marginalia-bag";
type BagLine = { id: number; qty: number };

function read(): BagLine[] {
  try {
    const parsed = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]") as BagLine[];
    return Array.isArray(parsed) ? parsed.filter((line) => Number.isFinite(line.id) && Number.isFinite(line.qty) && line.qty > 0) : [];
  } catch { return []; }
}
function write(lines: BagLine[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(lines));
  window.dispatchEvent(new Event("marginalia:cart"));
}

export function installCart() {
  if (typeof window === "undefined") return;
  const api = {
    add(id: number) {
      const book = BOOKS.find((item) => item.variants.some((variant) => variant.id === id));
      const variant = book?.variants.find((item) => item.id === id);
      if (!variant?.available) throw new Error("That edition is not available.");
      const lines = read();
      const existing = lines.find((line) => line.id === id);
      if (existing) existing.qty += 1;
      else lines.push({ id, qty: 1 });
      write(lines);
    },
    update(id: number, qty: number) {
      write(read().map((line) => line.id === id ? { ...line, qty } : line).filter((line) => line.qty > 0));
    },
    lines: read
  };
  (window as unknown as { MarginaliaCart?: typeof api }).MarginaliaCart = api;
}
