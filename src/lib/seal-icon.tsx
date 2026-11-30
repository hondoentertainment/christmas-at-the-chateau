import { ImageResponse } from "next/og";

export function sealIcon(size: number) {
  const stroke = Math.max(1, Math.round(size * 0.06));
  const inset = Math.round(size * 0.22);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#10241b",
        }}
      >
        <div
          style={{
            width: size - inset,
            height: size - inset,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            background: "#7a2433",
            border: `${stroke}px solid #d4bc7d`,
            transform: "rotate(45deg)",
          }}
        >
          <div
            style={{
              width: Math.max(2, Math.round(size * 0.16)),
              height: Math.max(2, Math.round(size * 0.16)),
              background: "#d4bc7d",
            }}
          />
        </div>
      </div>
    ),
    { width: size, height: size },
  );
}
