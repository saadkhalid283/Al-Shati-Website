/** Western digits to Arabic-Indic digits (and the decimal point), for Arabic copy. */
export const ar = (v: string | number) =>
  String(v).replace(/\d/g, (d) => "٠١٢٣٤٥٦٧٨٩"[+d]).replace(".", "٫");
