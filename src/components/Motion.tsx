"use client";

import { useEffect } from "react";
import { THEME } from "@/data/site";
import { BOOKS } from "@/data/books";
import { installCart } from "@/lib/cart";
import { bootMarginalia } from "@/lib/marginalia";

export function Motion() {
  useEffect(() => {
    const target = window as unknown as Record<string, unknown>;
    target.THEME = THEME;
    target.BOOKS = BOOKS;
    installCart();
    bootMarginalia();
  }, []);
  return null;
}
