import React from "react";
import { useState } from "react";
import Header from "./components/Header";
import QRForm from "./components/QRForm";
import QRPreview from "./components/QRPreview";
import DownloadOptions from "./components/Downloadoptions";

const App = () => {
  const [qrData, setQrData] = useState("");
  const [size, setSize] = useState(200);
  const [fgColor, setFgColor] = useState("#000000");
  const [bgColor, setBgColor] = useState("#ffffff");
  const [fileName, setFileName] = useState("");
  const [logoUrl, setLogoUrl] = useState("");



  return (
    <div
      className="min-h-screen bg-linear-to-br from-gray-900 via-black to-gray-800"
    >
      <Header />

      <main className="w-full max-w-5xl mx-auto px-4 pt-20 pb-8">
        <div className="flex flex-col md:flex-row md:items-start md:justify-center gap-10">

          <QRForm
                qrData={qrData}
                setQrData={setQrData}
                size={size}
                setSize={setSize}
                fgColor={fgColor}
                setFgColor={setFgColor}
                bgColor={bgColor}
                setBgColor={setBgColor}
                fileName={fileName}
                setFileName={setFileName}
                logoUrl={logoUrl}
                setLogoUrl={setLogoUrl}
          />

          <QRPreview
            value={qrData}
            size={size}
            fgColor={fgColor}
            bgColor={bgColor}
            fileName={fileName}
            logoUrl={logoUrl}
          />


        </div>
      </main>
    </div>
  );
};

export default App;
