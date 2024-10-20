import { currencyMapping } from "./dataValues";

// // Copy inner html to Clipboard
export function copyToClipboardById(elementId: string): void {
  const element = document.getElementById(elementId);
  if (element) {
    const textToCopy: string = element.innerText || element.textContent || "";
    navigator.clipboard
      .writeText(textToCopy)
      .then(() => {
        console.log("Text copied to clipboard");
      })
      .catch((err: any) => {
        console.error("Failed to copy text: ", err);
      });
  } else {
    console.error("Element not found");
  }
}

// Copy Text to Clipboard
export function copyTextToClipboard(text: string): void {
  navigator.clipboard
    .writeText(text)
    .then(() => {
      console.log("Text copied to clipboard");
    })
    .catch((err) => {
      console.error("Failed to copy text: ", err);
    });
}

// get symbol, formate through the ISO for the currency worldwide
export function getCurrencyWithSymbol(
  iso: string,
  amount: string | number = "",
  precision: number = 2
): { symbol: string; formattedValue?: string; precision?: number } {
  const currencySymbols: {
    [key: string]: { symbol: string; format: string };
  } = currencyMapping;

  const currencyData = currencySymbols[iso.toUpperCase()];

  if (!currencyData) {
    throw new Error("Unknown Currency ISO");
  }

  const { symbol, format } = currencyData;

  if (amount !== "") {
    const formatter = new Intl.NumberFormat(format, {
      minimumFractionDigits: precision,
      maximumFractionDigits: precision,
    });

    const formattedValue = formatter.format(Number(amount));

    return { symbol, formattedValue, precision };
  }

  return { symbol };
}

// Generate Random String
export function generateRandomString(length: number): string {
  const chars =
    "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*";
  let result = "";
  for (let i = 0; i < length; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return result;
}

// Debounce Function
export function debounce(
  func: (...args: any[]) => void,
  delay: number
): (...args: any[]) => void {
  let timeoutId: ReturnType<typeof setTimeout>;
  return (...args: any[]) => {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => func(...args), delay);
  };
}

// Check if an Object is Empty
export function isEmptyObject(obj: Record<string, any>): boolean {
  return Object.keys(obj).length === 0;
}

// Convert RGB to Hex
export function rgbToHex(r: number, g: number, b: number): string {
  return "#" + [r, g, b].map((x) => x.toString(16).padStart(2, "0")).join("");
}

// Capitalize the First Letter
export function capitalizeFirstLetter(str: string): string {
  if (!str) return "";
  return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
}

// Get Query Parameters from URL
export function getQueryParams(url: string): Record<string, string> {
  const params: Record<string, string> = {};
  const queryString = url.split("?")[1];
  if (!queryString) return params;

  const queryArray = queryString.split("&");
  queryArray.forEach((param) => {
    const [key, value] = param.split("=");
    params[decodeURIComponent(key)] = decodeURIComponent(value || "");
  });

  return params;
}

// Scroll to specific Element
export function scrollToElementById(elementId: string): void {
  const element = document.getElementById(elementId);
  if (element) {
    element.scrollIntoView({ behavior: "smooth" });
  }
}

// Throttle Function
export function throttle(
  func: (...args: any[]) => void,
  limit: number
): (...args: any[]) => void {
  let inThrottle: boolean;
  return function (...args: any[]) {
    if (!inThrottle) {
      func(...args);
      inThrottle = true;
      setTimeout(() => (inThrottle = false), limit);
    }
  };
}

// Check if Element is in Viewport
export function isElementInViewport(elementId: string): boolean {
  const element = document.getElementById(elementId);
  if (!element) return false;
  const rect = element.getBoundingClientRect();
  return (
    rect.top >= 0 &&
    rect.left >= 0 &&
    rect.bottom <= window.innerHeight &&
    rect.right <= window.innerWidth
  );
}

// Get Random Number in Range
export function getRandomNumber(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

// Check if Email is Valid
export function isValidEmail(email: string): boolean {
  const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  return emailRegex.test(email);
}

// Convert Hex to RGB
export function hexToRgb(
  hex: string
): { r: number; g: number; b: number } | null {
  const shorthandRegex = /^#?([a-f\d])([a-f\d])([a-f\d])$/i;
  const fullHex = hex.replace(
    shorthandRegex,
    (_, r, g, b) => r + r + g + g + b + b
  );
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(fullHex);
  return result
    ? {
        r: parseInt(result[1], 16),
        g: parseInt(result[2], 16),
        b: parseInt(result[3], 16),
      }
    : null;
}

// Check if a Value is an Object
export function isObject(value: any): boolean {
  return value && typeof value === "object" && !Array.isArray(value);
}

// Flatten an Array
export function flattenArray(arr: any[]): any[] {
  return arr.reduce(
    (flat, next) =>
      flat.concat(Array.isArray(next) ? flattenArray(next) : next),
    []
  );
}

// Check if a String is a Palindrome
export function isPalindrome(str: string): boolean {
  const cleanStr = str.replace(/[^A-Za-z0-9]/g, "").toLowerCase();
  return cleanStr === cleanStr.split("").reverse().join("");
}

// uuid (Generate Unique IDs)
export function generateUUID(): string {
  return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, function (c) {
    const r = (Math.random() * 16) | 0;
    const v = c === "x" ? r : (r & 0x3) | 0x8;
    return v.toString(16);
  });
}

// deepmerge (Deep Merge Objects)
export function deepMerge(target: any, source: any): any {
  for (const key in source) {
    if (source[key] instanceof Object) {
      if (!target[key]) {
        Object.assign(target, { [key]: {} });
      }
      deepMerge(target[key], source[key]);
    } else {
      Object.assign(target, { [key]: source[key] });
    }
  }
  return target;
}

// is-url (Check if a String is a Valid URL)
export function isValidURL(url: string): boolean {
  const urlRegex = /^(https?:\/\/)?([\da-z.-]+)\.([a-z.]{2,6})([/\w .-]*)*\/?$/;
  return urlRegex.test(url);
}

// slugify (Convert Strings to URL Slugs)
export function slugify(text: string): string {
  return text
    .toString()
    .toLowerCase()
    .trim()
    .replace(/\s+/g, "-") // Replace spaces with -
    .replace(/[^\w\-]+/g, "") // Remove all non-word characters
    .replace(/\-\-+/g, "-"); // Replace multiple dashes with a single dash
}

// camelcase (Convert Strings to camelCase)
export function toCamelCase(text: string): string {
  return text
    .toLowerCase()
    .replace(/[-_](.)/g, (_, char) => char.toUpperCase());
}

// is-empty (Check if an Object or Array is Empty)
export function isEmpty(value: any): boolean {
  if (Array.isArray(value) || typeof value === "string") {
    return value.length === 0;
  }
  if (value instanceof Object) {
    return Object.keys(value).length === 0;
  }
  return false;
}

// randomcolor (Generate Random Colors)
export function getRandomColor(): string {
  const letters = "0123456789ABCDEF";
  let color = "#";
  for (let i = 0; i < 6; i++) {
    color += letters[Math.floor(Math.random() * 16)];
  }
  return color;
}

// is-numeric (Check if Value is a Number)
export function isNumeric(value: any): boolean {
  return !isNaN(parseFloat(value)) && isFinite(value);
}

// object deep cloning
export function deepClone(obj: any): any {
  return JSON.parse(JSON.stringify(obj));
}

// object shallow clone
export function shallowClone<T>(obj: T): T {
  return { ...obj };
}

// get Browser name
export function getBrowserName(): string {
  const userAgent = navigator.userAgent;
  if (userAgent.indexOf("Firefox") > -1) {
    return "Firefox";
  } else if (userAgent.indexOf("Chrome") > -1) {
    return "Chrome";
  } else if (userAgent.indexOf("Safari") > -1) {
    return "Safari";
  }
  return "Unknown Browser";
}

// encode a string
export function base64EncodeUTF8(str: string): string {
  return btoa(unescape(encodeURIComponent(str)));
}
// decode a string
export function base64DecodeUTF8(str: string): string {
  return decodeURIComponent(escape(atob(str)));
}

// Unique Array
export function uniqueArray<T>(arr: T[]): T[] {
  return [...new Set(arr)];
}

// Splits an array into chunks of a specified size
export function chunkArray<T>(arr: T[], size: number): T[][] {
  const result: T[][] = [];
  for (let i = 0; i < arr.length; i += size) {
    result.push(arr.slice(i, i + size));
  }
  return result;
}

// Returns all keys of an object as an array.
export function getObjectKeys<T extends object>(obj: T): (keyof T)[] {
  return Object.keys(obj) as (keyof T)[];
}

// Pauses execution for a set number of milliseconds.
export function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
