"use client";

import { createContext, useContext } from "react";

/** Yang perlu diketahui isi bab tentang bukunya. */
export const BookNav = createContext<{ book: string; next?: string; goNext: () => void }>({ book: "", goNext: () => {} });
export const useBookNav = () => useContext(BookNav);
