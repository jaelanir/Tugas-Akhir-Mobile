/**
 * Menghasilkan token acak alfanumerik untuk keperluan QR Code Absensi.
 * Default panjang token adalah 6 karakter (misal: "X7Y2Z9").
 * 
 * @param length Panjang token yang diinginkan
 * @returns Token acak string kapital
 */
export const generateQRToken = (length: number = 6): string => {
  const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  let result = '';
  const charactersLength = characters.length;
  
  for (let i = 0; i < length; i++) {
    result += characters.charAt(Math.floor(Math.random() * charactersLength));
  }
  
  return result;
};
