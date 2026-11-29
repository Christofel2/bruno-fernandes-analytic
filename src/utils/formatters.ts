export const fmtNum = (val: number | null | undefined, decimals = 2): string => {
  if (val === null || val === undefined || Number.isNaN(val)) return "—";
  return val.toLocaleString("id-ID", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
};

export const fmtInt = (val: number | null | undefined): string => {
  if (val === null || val === undefined) return "—";
  return Math.round(val).toLocaleString("id-ID");
};

export const getDimBarColor = (val: number): string => {
  if (val >= 80) return "bg-emerald-500";
  if (val >= 65) return "bg-blue-500";
  if (val >= 45) return "bg-amber-500";
  return "bg-red-500";
};

export const getDimBadgeStyle = (val: number): string => {
  if (val >= 80) {
    return "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200 dark:bg-emerald-950/60 dark:text-emerald-300 dark:ring-emerald-800/70";
  }
  if (val >= 65) {
    return "bg-blue-50 text-blue-700 ring-1 ring-blue-200 dark:bg-blue-950/60 dark:text-blue-300 dark:ring-blue-800/70";
  }
  if (val >= 45) {
    return "bg-amber-50 text-amber-800 ring-1 ring-amber-200 dark:bg-amber-950/60 dark:text-amber-300 dark:ring-amber-800/70";
  }
  return "bg-red-50 text-red-700 ring-1 ring-red-200 dark:bg-red-950/60 dark:text-red-300 dark:ring-red-800/70";
};
