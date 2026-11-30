import { ImageResponse } from "next/og";

import { OgMark } from "@/lib/og-mark";
import { SITE_NAME } from "@/lib/site";

export const alt = SITE_NAME;
export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          display: "flex",
          width: "100%",
          height: "100%",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <OgMark size={180} />
      </div>
    ),
    size,
  );
}

export const dynamic = "force-static";
