import { Attachment } from '../models/market.models';

export const newId = (): string => crypto.randomUUID();

/** Converts Arabic/Persian digits to 0-9 and removes everything else. */
export function latinDigits(value: string): string {
  return value
    .replace(/[٠-٩۰-۹]/g, (c) => String(c.charCodeAt(0) - (c >= '۰' ? 1776 : 1632)))
    .replace(/\D/g, '');
}

/** True when the joined values contain the search text. */
export function matchesSearch(search: string, ...values: (string | undefined)[]): boolean {
  return values.join(' ').toLocaleLowerCase().includes(search.trim().toLocaleLowerCase());
}

/** Local preview of selected files. Replace with a real upload when the API is ready. */
export function toAttachments(files: File[]): Attachment[] {
  return files
    .filter((file) => file.size > 0)
    .map((file) => ({ name: file.name, url: URL.createObjectURL(file), image: file.type.startsWith('image/') }));
}

export function average(numbers: number[]): number | null {
  return numbers.length ? numbers.reduce((sum, n) => sum + n, 0) / numbers.length : null;
}
