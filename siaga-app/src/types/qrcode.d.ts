declare module 'qrcode' {
  interface QRCodeModules {
    size: number;
    get(row: number, col: number): number;
  }
  interface QRCodeResult {
    modules: QRCodeModules;
  }
  const QRCode: {
    create(
      text: string,
      options?: { errorCorrectionLevel?: 'L' | 'M' | 'Q' | 'H' }
    ): QRCodeResult;
  };
  export default QRCode;
}
