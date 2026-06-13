"use client";
import { use, useEffect, useState } from "react";

export default function GenerarQR({ params }) {
  const { id } = use(params);
  const [qr, setQr] = useState(null);
  const [loading, setLoading] = useState(true);
  const [downloadBusy, setDownloadBusy] = useState(false);
  const [error, setError] = useState("");

  function drawMedicalBadge(ctx, size) {
    const center = size / 2;
    const outerRadius = size * 0.13;
    const innerRadius = size * 0.11;
    const crossWidth = size * 0.03;
    const crossHeight = size * 0.08;

    ctx.save();

    ctx.beginPath();
    ctx.arc(center, center, outerRadius, 0, Math.PI * 2);
    ctx.fillStyle = "#ffffff";
    ctx.fill();

    ctx.beginPath();
    ctx.arc(center, center, innerRadius, 0, Math.PI * 2);
    ctx.fillStyle = "#dc2626";
    ctx.fill();

    ctx.fillStyle = "#ffffff";
    ctx.fillRect(center - crossWidth / 2, center - crossHeight / 2, crossWidth, crossHeight);
    ctx.fillRect(center - crossHeight / 2, center - crossWidth / 2, crossHeight, crossWidth);

    ctx.restore();
  }

  async function downloadHighQualityQR() {
    if (!qr || downloadBusy) return;

    try {
      setDownloadBusy(true);
      setError("");

      const img = new Image();
      img.src = qr;

      await new Promise((resolve, reject) => {
        img.onload = resolve;
        img.onerror = reject;
      });

      const size = 2048;
      const canvas = document.createElement("canvas");
      canvas.width = size;
      canvas.height = size;

      const ctx = canvas.getContext("2d");
      if (!ctx) throw new Error("No se pudo preparar la imagen.");

      ctx.fillStyle = "#ffffff";
      ctx.fillRect(0, 0, size, size);

      ctx.imageSmoothingEnabled = false;
      ctx.drawImage(img, 0, 0, size, size);
      drawMedicalBadge(ctx, size);

      const dataUrl = canvas.toDataURL("image/png", 1.0);
      const link = document.createElement("a");
      link.href = dataUrl;
      link.download = `lifetag-qr-medico-${id}.png`;
      link.click();
    } catch (err) {
      console.error("Error al descargar QR:", err);
      setError("No se pudo descargar el QR. Intenta de nuevo.");
    } finally {
      setDownloadBusy(false);
    }
  }

  useEffect(() => {
    async function fetchQR() {
      try {
        setLoading(true);
        setError("");

        const res = await fetch(`/api/qr?id=${id}`);
        const data = await res.json();

        if (!res.ok || !data?.qr) {
          throw new Error("QR no disponible");
        }

        setQr(data.qr);
      } catch (err) {
        console.error("Error al generar QR:", err);
        setError("No se pudo generar el QR de esta persona.");
      } finally {
        setLoading(false);
      }
    }

    fetchQR();
  }, [id]);

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-8 text-slate-900 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-3xl space-y-6">
        <header className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <p className="text-sm font-semibold uppercase tracking-wider text-indigo-600">
            LifeTag medico
          </p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight">Codigo QR de emergencia</h1>
          <p className="mt-2 text-slate-600">
            Este codigo incluye un distintivo de salud en el centro para identificarlo rapido en
            situaciones medicas.
          </p>
        </header>

        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex flex-col items-center gap-5">
            {loading ? (
              <p className="text-sm text-slate-600">Generando QR...</p>
            ) : qr ? (
              <div className="relative">
                <img
                  src={qr}
                    alt="Codigo QR de emergencia"
                    className="h-72 w-72 rounded-xl border border-slate-200 bg-white p-2 shadow-sm"
                  />

                  <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                    <div className="flex h-16 w-16 items-center justify-center rounded-full border-4 border-white bg-red-600 shadow-lg">
                      <div className="relative h-8 w-8">
                        <span className="absolute left-1/2 top-0 h-full w-2 -translate-x-1/2 rounded-sm bg-white" />
                        <span className="absolute left-0 top-1/2 h-2 w-full -translate-y-1/2 rounded-sm bg-white" />
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
              <p className="text-sm text-red-600">QR no disponible.</p>
            )}

            {error ? <p className="text-sm text-red-600">{error}</p> : null}

            <button
              type="button"
              onClick={downloadHighQualityQR}
              disabled={!qr || loading || downloadBusy}
              className="inline-flex items-center rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:bg-slate-300"
            >
              {downloadBusy ? "Preparando descarga..." : "Descargar QR en maxima calidad"}
            </button>
          </div>
        </section>
      </div>
    </main>
  );
}
