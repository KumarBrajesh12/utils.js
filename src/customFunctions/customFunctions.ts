import {currencyMapping} from './dataValues'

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
  