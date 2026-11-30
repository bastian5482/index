import { createFileRoute } from "@tanstack/react-router";
import { useEffect } from "react";
import body from "@/lynxora/body.html?raw";

export const Route = createFileRoute("/")({ component: Home });

function loadModule() {
  if (document.getElementById("lynxora-script")) return;
  const s = document.createElement("script");
  s.id = "lynxora-script";
  s.type = "module";
  s.src = "/lynxora.js?v=3";
  document.body.appendChild(s);
}

function Home() {
  useEffect(() => {
    if (!document.getElementById("lynxora-leaflet-css")) {
      const leafletCss = document.createElement("link");
      leafletCss.id = "lynxora-leaflet-css";
      leafletCss.rel = "stylesheet";
      leafletCss.href = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.css";
      leafletCss.crossOrigin = "";
      document.head.appendChild(leafletCss);
    }
    if (document.getElementById("lynxora-leaflet") || document.getElementById("lynxora-script")) {
      return;
    }
    const leaflet = document.createElement("script");
    leaflet.id = "lynxora-leaflet";
    leaflet.src = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.js";
    leaflet.crossOrigin = "";
    leaflet.onload = loadModule;
    leaflet.onerror = loadModule;
    document.body.appendChild(leaflet);
  }, []);

  return <div id="lynxora-app" dangerouslySetInnerHTML={{ __html: body }} />;
}
