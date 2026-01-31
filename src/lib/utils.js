import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs) {
  return twMerge(clsx(inputs));
}

/**
 * Shortens a transaction hash for display in UI
 * @param {string} hash - The full transaction hash
 * @param {number} startLength - Number of characters to show at the start (default: 6)
 * @param {number} endLength - Number of characters to show at the end (default: 4)
 * @returns {string} - Shortened hash in format "0x1234...abcd"
 */
export function shortenHash(hash, startLength = 6, endLength = 4) {
  if (!hash || typeof hash !== 'string') {
    return hash;
  }
  
  if (hash.length <= startLength + endLength) {
    return hash;
  }
  
  return `${hash.slice(0, startLength)}...${hash.slice(-endLength)}`;
}