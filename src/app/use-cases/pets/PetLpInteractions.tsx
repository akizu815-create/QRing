"use client";

import { useEffect, useRef, useState } from "react";

export function PetLpVideo() {
  const panel = useRef<HTMLDetailsElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  return (
<details className="optional-cm" ref={panel} onToggle={() => { if (!panel.current?.open) video.current?.pause(); }}><summary onClick={() => { if (!panel.current?.open) void video.current?.play().catch(() => {}); }}><span className="cm-thumb"><img src="/images/pets/lp/cm-thumb.jpg" alt="" loading="lazy" width="512" height="910" /><span className="play-mark" aria-hidden="true">▶</span></span><span className="cm-copy"><strong>もしものとき、どうつながる？</strong><span>25秒でわかる、つながるQR</span><span className="cm-action">タップして動画を見る</span></span></summary><figure><div className="video-frame"><video ref={video} aria-label="つながるQRペット向け25秒CM" controls src="/videos/pets/tsunagaru-qr-pet-web.mp4" id="cm" playsInline poster="/images/pets/lp/cm-thumb.jpg" preload="none"></video></div><figcaption className="small muted video-label">映像はイメージです（25秒）<br /><a href="/videos/pets/tsunagaru-qr-pet-web.mp4" target="_blank" rel="noopener">動画が再生できない場合はこちら</a></figcaption></figure></details>
  );
}

export function PetLpSticky() {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const hero = document.querySelector(".pet-lp .hero");
    const launch = document.querySelector(".pet-lp .launch");
    if (!hero || !launch) return;
    const update = () => {
      const heroEnd = hero.getBoundingClientRect().bottom;
      const launchTop = launch.getBoundingClientRect().top;
      setVisible(heroEnd < 80 && launchTop > window.innerHeight - 72);
    };
    update();
    window.addEventListener("scroll", update, {passive:true});
    window.addEventListener("resize", update);
    return () => { window.removeEventListener("scroll", update); window.removeEventListener("resize", update); };
  }, []);
  return <div className="sticky" hidden={!visible}><a className="btn" href="#pet-survey-heading">発売のお知らせを受け取る →</a></div>;
}
