// app/d/hscode/page.tsx — hscode 的页面
"use client";

import { useState } from "react";
import { useGenerate } from "@/core/useGenerate";
import { ImageDrop } from "@/core/ImageDrop";
import { demos } from "@/demos-material";
import { theme } from "@/demos/hscode/theme";

const material = demos.find((d) => d.slug === "hscode")!;

export default function Page() {
  const [destination, setDestination] = useState("");
  const [note, setNote] = useState("");
  const { run, loading, text, error } = useGenerate("hscode");

  return (
    <main
      className={`min-h-dvh px-5 pt-8 pb-10 ${theme.page} ${theme.font}`}
    >
      <div className="max-w-md mx-auto">
        <header className="mb-6 border-b-2 pb-4" style={{ borderColor: theme.ink }}>
          <p className="text-xs font-bold tracking-[0.22em] mb-2" style={{ color: theme.accent }}>
            JAPAN → WORLD
          </p>
          <h1 className="text-2xl font-black leading-tight">{material.emoji} {material.name}</h1>
          <p className="text-sm opacity-65 mt-1">{material.nameJa}</p>
        </header>

        <section className="space-y-4">
          <label className="block">
            <span className="block text-sm font-bold mb-1">寄往哪个国家？</span>
            <input
              value={destination}
              onChange={(event) => setDestination(event.target.value)}
              placeholder="例如：美国、法国（可不填）"
              className="w-full bg-white border-2 px-3 py-2.5 outline-none focus:ring-2"
              style={{ borderColor: theme.ink }}
            />
          </label>

          <label className="block">
            <span className="block text-sm font-bold mb-1">补充商品信息</span>
            <input
              value={note}
              onChange={(event) => setNote(event.target.value)}
              placeholder="例如：自制花生酱曲奇（可不填）"
              className="w-full bg-white border-2 px-3 py-2.5 outline-none focus:ring-2"
              style={{ borderColor: theme.ink }}
            />
          </label>

          <div className="p-3 border-2 bg-white" style={{ borderColor: theme.ink }}>
            <ImageDrop
              label="📷 拍下所有要寄的商品"
              onImage={(image) => void run("scan", { image, destination, note })}
            />
          </div>
          <p className="text-xs leading-relaxed opacity-60">
            小提示：包装正面与配料表拍得越清楚，食品分类越可靠。一次可拍多个商品。
          </p>
        </section>

        {loading && (
          <div className="mt-6 border-2 bg-white p-4 text-sm font-bold" style={{ borderColor: theme.ink }}>
            正在读取包装并匹配分类…
          </div>
        )}
        {error && <p className="text-sm mt-6 border-2 border-red-700 bg-red-50 p-4 text-red-800">{error}</p>}
        {!loading && text && (
          <section className="mt-6 border-2 p-4 shadow-[5px_5px_0_#172033]" style={{ borderColor: theme.ink, background: theme.paper }}>
            <div className="flex items-center justify-between border-b pb-2 mb-3" style={{ borderColor: theme.ink }}>
              <h2 className="font-black">识别结果</h2>
              <span className="text-xs font-bold" style={{ color: theme.accent }}>HS 6-DIGIT</span>
            </div>
            <pre className="whitespace-pre-wrap font-sans text-sm leading-6">{text}</pre>
          </section>
        )}

      </div>
    </main>
  );
}
