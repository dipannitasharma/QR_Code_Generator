import React, { useRef } from "react";
import { FiRotateCcw, FiUpload, FiX } from "react-icons/fi";

const QRForm = ({
            qrData,
            setQrData,
            size,
            setSize,
            fgColor,
            setFgColor,
            bgColor,
            setBgColor,
            fileName,
            setFileName,
            logoUrl,
            setLogoUrl,
            }) => {
            const fileInputRef = useRef(null);

            const handleSizeChange = (e) => {
            const value = e.target.value;

            // Allow empty input while typing
            if (value === "") {
                setSize("");
                return;
            }

            const numberValue = Number(value);

            if (!isNaN(numberValue)) {
                setSize(numberValue);
            }
            };

            const handleSizeBlur = () => {
            if (!size || size < 100) {
                setSize(100);
            } else if (size > 400) {
                setSize(400);
            }
            };

            const handleLogoUpload = (e) => {
              const file = e.target.files[0];
              if (!file) return;
              const reader = new FileReader();
              reader.onload = (ev) => {
                setLogoUrl(ev.target.result);
              };
              reader.readAsDataURL(file);
            };

            const handleRemoveLogo = () => {
              setLogoUrl("");
              if (fileInputRef.current) {
                fileInputRef.current.value = "";
              }
            };


  return (
  <div
  className="w-full md:w-[480px] h-[530px]
             bg-white/10 backdrop-blur-lg
             border border-white/20
             rounded-xl shadow-xl mt-5
             flex flex-col text-white"
>


<div className="flex-1 overflow-y-auto custom-scroll p-5 space-y-6 pr-2">

    {/* Header with Reset Button */}
    <div className="flex items-center justify-between">
      <h2 className="text-lg font-semibold tracking-wide">
        Customize Your QR Code
      </h2>
      <button
        onClick={() => {
          setQrData("");
          setSize(200);
          setFgColor("#000000");
          setBgColor("#ffffff");
          setFileName("");
          setLogoUrl("");
          if (fileInputRef.current) {
            fileInputRef.current.value = "";
          }
        }}
        title="Reset all"
        className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg
                   bg-white/15 hover:bg-white/25
                   text-sm text-white/80 hover:text-white
                   transition duration-300"
      >
        <FiRotateCcw size={14} />
        Reset
      </button>
    </div>

      {/* Text Input */}
      <div>
        <label className="block mb-2 text-sm text-white/80">
          Enter Text or URL
        </label>
        <input
          type="text"
          value={qrData}
          onChange={(e) => setQrData(e.target.value)}
          placeholder="https://example.com"
          className="w-full p-3 rounded-xl
                     bg-white/20 border border-white/30
                     text-white placeholder-white/60
                     focus:outline-none focus:ring-2 focus:ring-white/40"
        />
      </div>

            {/* Size Input */}
            
        <div>
        <label className="block mb-2 text-sm text-white/80">
            QR Size
        </label>

        <div className="relative">
            <input
        type="number"
        min={100}
        max={400}
        step={10}
        value={size}
        onChange={handleSizeChange}
        onBlur={handleSizeBlur}
        className="w-full p-3 pr-12 rounded-xl
                    bg-white/20 border border-white/30
                    text-white focus:outline-none
                    focus:ring-2 focus:ring-white/40"
        />


            <span className="absolute right-4 top-1/2 -translate-y-1/2 text-sm text-white/60">
                px
        </span>
    </div>

  <p className="mt-1 text-xs text-white/50">
    Min: 100px • Max: 400px
  </p>
</div>


      {/* Color Pickers */}
      <div className="grid grid-cols-2 gap-6">
        <div>
          <label className="block mb-2 text-sm text-white/80">
            Foreground
          </label>
          <input
            type="color"
            value={fgColor}
            onChange={(e) => setFgColor(e.target.value)}
            className="w-full h-12 rounded-lg cursor-pointer"
          />
        </div>

        <div>
          <label className="block mb-2 text-sm text-white/80">
            Background
          </label>
          <input
            type="color"
            value={bgColor}
            onChange={(e) => setBgColor(e.target.value)}
            className="w-full h-12 rounded-lg cursor-pointer"
          />
        </div>
      </div>
      {/* File Name */}
<div>
  <label className="block mb-2 text-sm text-white/80">
    Download File Name
  </label>

  <div className="relative">
    <input
      type="text"
      value={fileName}
      onChange={(e) => setFileName(e.target.value)}
      placeholder="e.g. my-qr-code"
      className="w-full p-3 pr-12 rounded-xl
                 bg-white/20 border border-white/30
                 text-white placeholder-white/60
                 focus:outline-none focus:ring-2 focus:ring-white/40"
    />

    <span className="absolute right-4 top-1/2 -translate-y-1/2 text-sm text-white/60">
      .png / .jpg
    </span>
  </div>

  <p className="mt-1 text-xs text-white/50">
    Leave empty to use default name
  </p>
</div>

      {/* Logo Upload */}
      <div>
        <label className="block mb-2 text-sm text-white/80">
          Logo (Center of QR)
        </label>
        {!logoUrl ? (
          <label
            htmlFor="logo-upload"
            className="flex items-center justify-center gap-2 w-full p-3 rounded-xl
                       bg-white/10 border border-dashed border-white/30
                       text-white/60 hover:bg-white/15 hover:text-white/80
                       cursor-pointer transition duration-300"
          >
            <FiUpload size={16} />
            <span>Upload Logo Image</span>
          </label>
        ) : (
          <div className="flex items-center gap-3 p-3 rounded-xl bg-white/10 border border-white/30">
            <img
              src={logoUrl}
              alt="Logo preview"
              className="w-10 h-10 rounded-md object-contain bg-white/20"
            />
            <span className="flex-1 text-sm text-white/70 truncate">Logo uploaded</span>
            <button
              onClick={handleRemoveLogo}
              className="p-1.5 rounded-lg bg-white/15 hover:bg-red-500/30
                         text-white/60 hover:text-red-300
                         transition duration-300"
              title="Remove logo"
            >
              <FiX size={14} />
            </button>
          </div>
        )}
        <input
          ref={fileInputRef}
          id="logo-upload"
          type="file"
          accept="image/*"
          onChange={handleLogoUpload}
          className="hidden"
        />
        <p className="mt-1 text-xs text-white/50">
          PNG or JPG recommended. Will be placed in center.
        </p>
      </div>
</div>
    </div>
  );
};      

export default QRForm;
