"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Camera, Download, ImageUp, Share2, SwitchCamera } from "lucide-react";
import { Button } from "@/components/ui/button";
import { booth } from "@/config/photo-booth";
import { event } from "@/config/event";
import { drawFrame, type Paper } from "@/lib/frame-canvas";
import { frameFileName, shotsFor, type FrameStyle } from "@/lib/photo-frame";
import { cn } from "@/lib/utils";

const buttonClass = "h-12 rounded-none px-5 text-sm";
const outlineClass = cn(buttonClass, "border-gold/70 bg-transparent text-ivory hover:bg-gold/10");
/** Time to get in the photo, then to change the pose. */
const FIRST_COUNT = 10;
const NEXT_COUNT = 4;

function wait(ms: number, signal: AbortSignal) {
  return new Promise<void>((resolve, reject) => {
    const timer = window.setTimeout(resolve, ms);
    signal.addEventListener("abort", () => {
      window.clearTimeout(timer);
      reject(signal.reason);
    });
  });
}

export function PhoneBooth() {
  const video = useRef<HTMLVideoElement>(null);
  const files = useRef<HTMLInputElement>(null);
  const run = useRef<AbortController | null>(null);
  const stream = useRef<MediaStream | null>(null);
  const [style, setStyle] = useState<FrameStyle>("strip");
  const [facing, setFacing] = useState<"user" | "environment">("user");
  const [cameraOn, setCameraOn] = useState(false);
  const [count, setCount] = useState<number | null>(null);
  const [taken, setTaken] = useState(0);
  const [shots, setShots] = useState<ImageBitmap[]>([]);
  const [message, setMessage] = useState("");
  const total = shotsFor[style];

  const stopCamera = useCallback(() => {
    run.current?.abort();
    stream.current?.getTracks().forEach((track) => track.stop());
    stream.current = null;
    setCameraOn(false);
    setCount(null);
    setTaken(0);
  }, []);

  useEffect(
    () => () => {
      run.current?.abort();
      stream.current?.getTracks().forEach((track) => track.stop());
    },
    [],
  );

  async function startCamera(side: "user" | "environment") {
    stopCamera();
    setMessage("");
    try {
      const next = await navigator.mediaDevices.getUserMedia({
        audio: false,
        video: { facingMode: side, width: { ideal: 1920 }, height: { ideal: 1440 } },
      });
      stream.current = next;
      setFacing(side);
      setCameraOn(true);
      if (video.current) {
        video.current.srcObject = next;
        await video.current.play();
      }
    } catch {
      stopCamera();
      setMessage("The camera did not open. Allow it in your browser, or choose photos you already have.");
    }
  }

  async function shoot() {
    const source = video.current;
    if (!source) return;
    const control = new AbortController();
    run.current = control;
    const next: ImageBitmap[] = [];
    try {
      for (let index = 0; index < total; index += 1) {
        for (let left = index === 0 ? FIRST_COUNT : NEXT_COUNT; left > 0; left -= 1) {
          setCount(left);
          await wait(1000, control.signal);
        }
        next.push(await createImageBitmap(source));
        setTaken(index + 1);
      }
      setShots(next);
      stopCamera();
    } catch {
      if (!control.signal.aborted) setMessage("That photo did not take. Try again.");
      setCount(null);
      setTaken(0);
    }
  }

  async function choose(list: FileList | null) {
    if (!list?.length) return;
    setMessage("");
    const loaded = await Promise.allSettled(
      [...list].slice(0, total).map((file) => createImageBitmap(file, { imageOrientation: "from-image" })),
    );
    const good = loaded.flatMap((item) => (item.status === "fulfilled" ? [item.value] : []));
    if (good.length < loaded.length) {
      setMessage("This browser cannot open one of those photos. Try a JPEG, or a screenshot of it.");
    }
    if (good.length) {
      stopCamera();
      setShots(good);
    }
  }

  if (shots.length) {
    return <Framed shots={shots} style={style} notice={message} onAgain={() => setShots([])} />;
  }

  const counting = count !== null;
  return (
    <div className="mx-auto max-w-xl text-center">
      <div className="flex justify-center gap-2" role="group" aria-label="Kind of picture">
        {(
          [
            ["strip", "Strip of three"],
            ["postcard", "One postcard"],
          ] as const
        ).map(([value, label]) => (
          <Button
            key={value}
            type="button"
            variant={style === value ? "default" : "outline"}
            className={style === value ? buttonClass : outlineClass}
            aria-pressed={style === value}
            disabled={counting}
            onClick={() => setStyle(value)}
          >
            {label}
          </Button>
        ))}
      </div>

      <div
        className={cn(
          "relative mt-5 overflow-hidden border border-gold/40 bg-black/40",
          style === "strip" || !cameraOn ? "aspect-[4/3]" : "",
        )}
      >
        <video
          ref={video}
          playsInline
          muted
          aria-label="Camera preview"
          className={cn(
            "w-full",
            style === "strip" ? "h-full object-cover" : "h-auto max-h-[70svh] object-contain",
            facing === "user" && "-scale-x-100",
            !cameraOn && "hidden",
          )}
        />
        {cameraOn ? null : (
          <div className="flex h-full flex-col items-center justify-center gap-4 p-6">
            <Button type="button" className={buttonClass} onClick={() => void startCamera(facing)}>
              <Camera aria-hidden="true" /> Open the camera
            </Button>
            <Button type="button" variant="outline" className={outlineClass} onClick={() => files.current?.click()}>
              <ImageUp aria-hidden="true" /> {total > 1 ? "Choose photos" : "Choose a photo"}
            </Button>
          </div>
        )}
        {counting ? (
          <p
            className="pointer-events-none absolute inset-0 flex items-center justify-center font-display text-[9rem] leading-none text-ivory [text-shadow:0_2px_24px_#000]"
            aria-hidden="true"
          >
            {count}
          </p>
        ) : null}
      </div>
      <input
        ref={files}
        type="file"
        accept="image/*"
        multiple={total > 1}
        hidden
        onChange={(change) => {
          void choose(change.target.files);
          change.target.value = "";
        }}
      />

      <p className="mt-3 min-h-6 text-base text-ivory" role="status">
        {counting ? (total > 1 ? `Photo ${Math.min(taken + 1, total)} of ${total}` : "Get ready") : message}
      </p>

      {cameraOn ? (
        <div className="mt-3 flex flex-wrap justify-center gap-2">
          {counting ? (
            <Button
              type="button"
              variant="outline"
              className={outlineClass}
              onClick={() => run.current?.abort()}
            >
              Stop
            </Button>
          ) : (
            <>
              <Button type="button" className={buttonClass} onClick={() => void shoot()}>
                <Camera aria-hidden="true" /> Start, {FIRST_COUNT} seconds
              </Button>
              <Button
                type="button"
                variant="outline"
                className={outlineClass}
                onClick={() => void startCamera(facing === "user" ? "environment" : "user")}
              >
                <SwitchCamera aria-hidden="true" /> Turn camera
              </Button>
              <Button type="button" variant="outline" className={outlineClass} onClick={stopCamera}>
                Close
              </Button>
            </>
          )}
        </div>
      ) : null}
      <p className="mt-4 text-sm text-ivory-dim">{booth.privacy}</p>
    </div>
  );
}

function Framed({
  shots,
  style,
  notice,
  onAgain,
}: {
  shots: ImageBitmap[];
  style: FrameStyle;
  notice: string;
  onAgain: () => void;
}) {
  const [paper, setPaper] = useState<Paper>("velvet");
  const [caption, setCaption] = useState("");
  const [picture, setPicture] = useState<{ file: File; url: string } | null>(null);
  const [message, setMessage] = useState(notice);

  useEffect(() => {
    let current = true;
    let url = "";
    // A short pause, so typing a line does not redraw on every letter.
    const timer = window.setTimeout(async () => {
      try {
        const blob = await drawFrame(shots, style, paper, caption);
        if (!current) return;
        url = URL.createObjectURL(blob);
        setPicture({ file: new File([blob], frameFileName(event.title, style), { type: blob.type }), url });
      } catch {
        if (current) setMessage("The frame could not be drawn in this browser.");
      }
    }, 150);
    return () => {
      current = false;
      window.clearTimeout(timer);
      if (url) window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    };
  }, [shots, style, paper, caption]);

  function save() {
    if (!picture) return;
    const link = document.createElement("a");
    link.href = picture.url;
    link.download = picture.file.name;
    link.click();
  }

  async function share() {
    if (!picture) return;
    const payload = { files: [picture.file], text: event.photoHashtag };
    if (!navigator.canShare?.(payload)) {
      save();
      setMessage("Saved to your device. Share it from there.");
      return;
    }
    try {
      await navigator.share(payload);
    } catch (error) {
      if (!(error instanceof DOMException && error.name === "AbortError")) {
        setMessage("Sharing did not open. Save the picture instead.");
      }
    }
  }

  return (
    <div className="mx-auto max-w-3xl">
      <div className="grid items-start gap-6 sm:grid-cols-2">
        <div className={cn("mx-auto w-full", style === "strip" ? "max-w-[15rem]" : "max-w-md")}>
          {picture ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={picture.url}
              alt={`Your ${style === "strip" ? "photo strip" : "postcard"} from ${event.title}`}
              className="h-auto w-full shadow-[0_18px_50px_rgba(0,0,0,0.5)]"
            />
          ) : (
            <p className="py-24 text-center text-ivory-dim">Framing your photos</p>
          )}
        </div>
        <div className="space-y-5">
          <div>
            <label htmlFor="booth-line" className="block text-sm text-gold">
              Add a line, if you like
            </label>
            <input
              id="booth-line"
              value={caption}
              maxLength={40}
              autoComplete="off"
              onChange={(change) => setCaption(change.target.value)}
              className="mt-2 h-12 w-full border border-gold/50 bg-black/25 px-3 text-base text-ivory focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold"
            />
          </div>
          <div role="group" aria-label="Paper" className="flex gap-2">
            {(["velvet", "parchment"] as const).map((value) => (
              <Button
                key={value}
                type="button"
                variant={paper === value ? "default" : "outline"}
                className={cn(paper === value ? buttonClass : outlineClass, "capitalize")}
                aria-pressed={paper === value}
                onClick={() => setPaper(value)}
              >
                {value}
              </Button>
            ))}
          </div>
          <div className="flex flex-wrap gap-2">
            <Button type="button" className={buttonClass} disabled={!picture} onClick={() => void share()}>
              <Share2 aria-hidden="true" /> Share
            </Button>
            <Button type="button" variant="outline" className={outlineClass} disabled={!picture} onClick={save}>
              <Download aria-hidden="true" /> Save
            </Button>
            <Button type="button" variant="outline" className={outlineClass} onClick={onAgain}>
              Start again
            </Button>
          </div>
          <p role="status" className="min-h-6 text-sm text-ivory">
            {message}
          </p>
          <p className="text-sm text-ivory-dim">{booth.privacy}</p>
        </div>
      </div>
    </div>
  );
}
