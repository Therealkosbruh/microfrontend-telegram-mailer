const PHONE_TEMPLATE = "+7 (###) ###-##-##" as const;
const DIGIT_CHAR = "#" as const;

type MaskFormatter = (input: string) => string;

function normalizeToDigits(value: string): string {
  const digits = value.replace(/\D/g, "");
  if (!digits) return "";
  if (digits[0] === "8" || digits[0] === "7") return digits.slice(1);
  return digits;
}

function createMaskFormatter(template: string): MaskFormatter {
  return (input: string): string => {
    const digits = normalizeToDigits(input);
    let result = "";
    let i = 0;

    for (const ch of template) {
      if (i >= digits.length) break;
      result += ch === DIGIT_CHAR ? digits[i++] : ch;
    }

    return result;
  };
}

export const formatPhoneNumber: MaskFormatter =
  createMaskFormatter(PHONE_TEMPLATE);
