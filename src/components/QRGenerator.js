import React from "react";
import { QRCodeCanvas } from "qrcode.react"; // ✅ Correct import

const QRGenerator = ({ value }) => {
  return <QRCodeCanvas value={value} size={128} />;
};

export default QRGenerator;
