// src/components/WebcamFeed.tsx
import React, { useEffect, useRef, useState } from "react";
import * as tf from "@tensorflow/tfjs-core";
import "@tensorflow/tfjs-backend-webgl";
import * as posedetection from "@tensorflow-models/pose-detection";

type WebcamFeedProps = {
  onFallDetected?: (snapshotDataUrl?: string) => void;
};

type Sample = {
  label: 0 | 1;
  width: number;
  height: number;
  frames: number[][];
};

const WebcamFeed: React.FC<WebcamFeedProps> = ({ onFallDetected }) => {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const [status, setStatus] = useState("Camera is OFF");

  const streamRef = useRef<MediaStream | null>(null);
  const detectorRef = useRef<posedetection.PoseDetector | null>(null);
  const detectIntervalRef = useRef<number | null>(null);

  const fallCounterRef = useRef<number>(0);
  const horizontalCounterRef = useRef<number>(0);
  const lastNoseYRef = useRef<number | null>(null);

  // ==== Data collection ====
  const samplesRef = useRef<Sample[]>([]);
  const recordRef = useRef<boolean>(false);
  const currentFramesRef = useRef<number[][]>([]);

  const startRecordingSample = () => {
    currentFramesRef.current = [];
    recordRef.current = true;
    setStatus("Recording sample...");
  };

  const stopRecordingSample = (label: 0 | 1) => {
    recordRef.current = false;
    const w = videoRef.current?.videoWidth || 640;
    const h = videoRef.current?.videoHeight || 480;

    samplesRef.current.push({
      label,
      width: w,
      height: h,
      frames: currentFramesRef.current.slice(),
    });

    currentFramesRef.current = [];
    setStatus(
      `Saved sample with label ${label} (${label === 1 ? "Fall" : "Normal"})`
    );
  };

  const downloadSamples = () => {
    if (samplesRef.current.length === 0) {
      window.alert("No samples recorded yet!");
      return;
    }
    const blob = new Blob([JSON.stringify(samplesRef.current)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "fall_samples.json";
    a.click();
    URL.revokeObjectURL(url);
  };

  // ==== Camera control ====
  const startCamera = async () => {
    try {
      setStatus("Requesting camera access...");
      const stream = await navigator.mediaDevices.getUserMedia({
        video: true,
        audio: false,
      });
      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
      setStatus("Camera is ON");
      await startDetector();
    } catch (err) {
      console.error(err);
      setStatus("Could not access camera: " + String(err));
    }
  };

  const stopCamera = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((t) => t.stop());
      streamRef.current = null;
    }
    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }
    stopDetector();
    setStatus("Camera is OFF");
  };

  // ==== Drawing ====
  const drawPose = (
    keypoints: posedetection.Keypoint[] | null,
    isFalling: boolean
  ) => {
    const canvas = canvasRef.current;
    const video = videoRef.current;
    if (!canvas || !video || !keypoints) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    const keypointColor = isFalling ? "red" : "lime";

    // draw keypoints
    keypoints.forEach((kpt) => {
      if (kpt.x != null && kpt.y != null) {
        ctx.fillStyle = keypointColor;
        ctx.beginPath();
        ctx.arc(kpt.x, kpt.y, 4, 0, 2 * Math.PI);
        ctx.fill();
      }
    });

    // MoveNet skeleton
    const skeleton: Array<[number, number]> = [
      [5, 7],
      [7, 9],
      [6, 8],
      [8, 10],
      [5, 6],
      [5, 11],
      [6, 12],
      [11, 12],
      [11, 13],
      [13, 15],
      [12, 14],
      [14, 16],
    ];

    ctx.strokeStyle = keypointColor;
    ctx.lineWidth = 2;

    skeleton.forEach(([i, j]) => {
      const k1 = keypoints[i];
      const k2 = keypoints[j];
      if (
        k1 &&
        k2 &&
        k1.x != null &&
        k1.y != null &&
        k2.x != null &&
        k2.y != null
      ) {
        ctx.beginPath();
        ctx.moveTo(k1.x, k1.y);
        ctx.lineTo(k2.x, k2.y);
        ctx.stroke();
      }
    });
  };

  // ==== Pose detector ====
  const startDetector = async () => {
    if (detectorRef.current || !videoRef.current) return;

    try {
      await tf.setBackend("webgl");
      await tf.ready();

      const detector = await posedetection.createDetector(
        posedetection.SupportedModels.MoveNet,
        {
          modelType: posedetection.movenet.modelType.SINGLEPOSE_LIGHTNING,
        }
      );
      detectorRef.current = detector;

      const detectFrame = async () => {
        try {
          const video = videoRef.current;
          const detectorInstance = detectorRef.current;
          if (!video || !detectorInstance || video.readyState < 2) return;

          const videoW = video.videoWidth || 640;
          const videoH = video.videoHeight || 480;

          const poses = await detectorInstance.estimatePoses(
            video
          ); /* Pose[] */

          if (!poses || poses.length === 0) return;

          const keypoints = poses[0].keypoints;

          // === recording normalized keypoints ===
          if (recordRef.current) {
            const frameVector = keypoints
              .map((k) => [
                k.x != null ? k.x / videoW : 0,
                k.y != null ? k.y / videoH : 0,
              ])
              .flat();
            currentFramesRef.current.push(frameVector);
          }

          // find keypoint by name, if name exists
          const findByName = (name: string): posedetection.Keypoint | null => {
            const k = keypoints.find((p) => p.name === name);
            return k ?? null;
          };

          const leftShoulder = findByName("left_shoulder");
          const rightShoulder = findByName("right_shoulder");
          const leftHip = findByName("left_hip");
          const rightHip = findByName("right_hip");
          const nose = findByName("nose");

          let isFalling = false;

          if (leftShoulder && rightShoulder && leftHip && rightHip) {
            const sx = (leftShoulder.x + rightShoulder.x) / 2;
            const sy = (leftShoulder.y + rightShoulder.y) / 2;
            const hx = (leftHip.x + rightHip.x) / 2;
            const hy = (leftHip.y + rightHip.y) / 2;

            const dx = hx - sx;
            const dy = hy - sy;

            const angleDeg = Math.abs(
              (Math.atan2(dy, dx) * 180) / Math.PI - 90
            ); // deviation from vertical

            const noseY = nose ? nose.y : null;
            let noseDrop = 0;
            if (noseY != null && lastNoseYRef.current != null) {
              noseDrop = noseY - lastNoseYRef.current;
            }
            lastNoseYRef.current = noseY;

            const ANGLE_THRESHOLD = 30;
            const NOSE_DROP_PX = 12;
            const FALL_FRAMES_TRIGGER = 4;

            const noseDropRel = videoH ? noseDrop / videoH : 0;

            const isTorsoHorizontal = angleDeg > ANGLE_THRESHOLD;
            const isNoseDropFast =
              noseDrop > NOSE_DROP_PX || noseDropRel > 0.02;

            if (isTorsoHorizontal) {
              horizontalCounterRef.current += 1;
            } else {
              horizontalCounterRef.current = Math.max(
                0,
                horizontalCounterRef.current - 1
              );
            }

            if (isNoseDropFast || (isTorsoHorizontal && noseY != null)) {
              fallCounterRef.current += 1;
            } else {
              fallCounterRef.current = Math.max(
                0,
                fallCounterRef.current - 1
              );
            }

            isFalling =
              fallCounterRef.current >=
                Math.max(2, Math.floor(FALL_FRAMES_TRIGGER / 2)) ||
              horizontalCounterRef.current >= FALL_FRAMES_TRIGGER;

            drawPose(keypoints, isFalling);

            if (
              fallCounterRef.current >= FALL_FRAMES_TRIGGER * 1.5 ||
              horizontalCounterRef.current >= FALL_FRAMES_TRIGGER
            ) {
              fallCounterRef.current = 0;
              horizontalCounterRef.current = 0;

              try {
                let snapshot: string | undefined;
                if (video) {
                  const off = document.createElement("canvas");
                  off.width = video.videoWidth || 640;
                  off.height = video.videoHeight || 480;
                  const ctx = off.getContext("2d");
                  if (ctx) {
                    ctx.drawImage(video, 0, 0, off.width, off.height);
                    snapshot = off.toDataURL("image/png");
                  }
                }
                if (onFallDetected) onFallDetected(snapshot);
              } catch {
                if (onFallDetected) onFallDetected();
              }

              try {
                window.alert("ALERT: Possible fall detected!");
              } catch {
                // ignore
              }
            }
          } else {
            drawPose(keypoints, false);
          }
        } catch (e) {
          console.warn("detection error", e);
        }
      };

      // ~6 FPS
      const intervalId = window.setInterval(detectFrame, 150);
      detectIntervalRef.current = intervalId;
    } catch (e) {
      console.warn("Could not start pose detector", e);
    }
  };

  const stopDetector = () => {
    if (detectIntervalRef.current != null) {
      window.clearInterval(detectIntervalRef.current);
      detectIntervalRef.current = null;
    }
    if (detectorRef.current) {
      detectorRef.current.dispose();
      detectorRef.current = null;
    }
    fallCounterRef.current = 0;
    horizontalCounterRef.current = 0;
    lastNoseYRef.current = null;

    if (canvasRef.current) {
      const ctx = canvasRef.current.getContext("2d");
      if (ctx) {
        ctx.clearRect(0, 0, canvasRef.current.width, canvasRef.current.height);
      }
    }
  };

  // sync canvas & cleanup
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const syncCanvasSize = () => {
      if (canvasRef.current && video) {
        canvasRef.current.width = video.videoWidth || 640;
        canvasRef.current.height = video.videoHeight || 480;
      }
    };

    video.addEventListener("loadedmetadata", syncCanvasSize);

    return () => {
      video.removeEventListener("loadedmetadata", syncCanvasSize);
      stopCamera();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="rounded-2xl shadow-md bg-white p-4 space-y-3">
      <h2 className="text-lg font-semibold">Elderly Room – Live Webcam</h2>

      <div className="relative w-full max-w-md">
        <video
          ref={videoRef}
          autoPlay
          playsInline
          className="w-full rounded-xl bg-black"
        />
        <canvas
          ref={canvasRef}
          className="absolute top-0 left-0 w-full rounded-xl"
          style={{ maxWidth: "28rem" }}
        />
      </div>

      <div className="flex flex-wrap gap-2">
        <button
          onClick={startCamera}
          className="px-3 py-1 rounded-lg text-sm font-medium bg-emerald-600 text-white"
        >
          Start Camera
        </button>
        <button
          onClick={stopCamera}
          className="px-3 py-1 rounded-lg text-sm font-medium bg-slate-200"
        >
          Stop Camera
        </button>

        <button
          onClick={startRecordingSample}
          className="px-3 py-1 rounded-lg text-sm font-medium bg-indigo-600 text-white"
        >
          Start Recording
        </button>
        <button
          onClick={() => stopRecordingSample(0)}
          className="px-3 py-1 rounded-lg text-sm font-medium bg-slate-300"
        >
          Stop as Normal (0)
        </button>
        <button
          onClick={() => stopRecordingSample(1)}
          className="px-3 py-1 rounded-lg text-sm font-medium bg-rose-500 text-white"
        >
          Stop as Fall (1)
        </button>
        <button
          onClick={downloadSamples}
          className="px-3 py-1 rounded-lg text-sm font-medium bg-amber-500 text-white"
        >
          Download Samples
        </button>
      </div>

      <p className="text-xs text-slate-600">{status}</p>
      <p className="text-xs text-slate-500">
        🟢 Lime keypoints = Normal posture | 🔴 Red keypoints = Fall detected
      </p>
    </div>
  );
};

export default WebcamFeed;
