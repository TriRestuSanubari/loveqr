"use client";

import QRCode from "qrcode";
import { useEffect, useState } from "react";
import { FiCopy, FiDownload, FiExternalLink } from "react-icons/fi";

export function QrTools({ url }: { url: string }) {
  const [qr, setQr] = useState("");

  useEffect(() => {
    QRCode.toDataURL(url, {
      width: 720,
      margin: 2,
      color: { dark: "#3f1235", light: "#fff7fb" },
    }).then(setQr);
  }, [url]);

  return (
    <div className="rounded-[1.5rem] border border-rose-100 bg-white/80 p-4 shadow-sm">
      {qr ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img alt="Memory QR code" className="mx-auto size-36 rounded-2xl" src={qr} />
      ) : (
        <div className="mx-auto size-36 animate-pulse rounded-2xl bg-rose-100" />
      )}
      <p className="mt-3 truncate text-center text-xs text-zinc-500">{url}</p>
      <div className="mt-4 grid grid-cols-3 gap-2">
        <button className="icon-button" type="button" onClick={() => navigator.clipboard.writeText(url)} aria-label="Copy URL">
          <FiCopy />
        </button>
        <a className="icon-button" href={qr} download="loveqr.png" aria-label="Download QR">
          <FiDownload />
        </a>
        <a className="icon-button" href={url} target="_blank" rel="noreferrer" aria-label="Preview memory">
          <FiExternalLink />
        </a>
      </div>
    </div>
  );
}
