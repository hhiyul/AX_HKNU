import { useEffect, useState } from "react";
import { Button, PageHeader, fileData } from "./components";
export default function ImageEditor({
  source,
  save,
  close,
  notify,
}: {
  source: string;
  save: (s: string) => void;
  close: () => void;
  notify: (s: string) => void;
}) {
  const [image, setImage] = useState(source),
    [rotation, setRotation] = useState(0),
    [zoom, setZoom] = useState(1),
    [brightness, setBrightness] = useState(100),
    [aspect, setAspect] = useState("1:1");
  useEffect(() => {
    setImage(source);
    setRotation(0);
    setZoom(1);
    setBrightness(100);
    setAspect("1:1");
  }, [source]);
  const commit = async () => {
    if (!image) {
      notify("편집할 이미지를 선택해 주세요.");
      return;
    }
    const im = new Image();
    im.src = image;
    await im.decode();
    const [w, h] = aspect.split(":").map(Number),
      canvas = document.createElement("canvas");
    canvas.width = 1200;
    canvas.height = Math.round((1200 * h) / w);
    const ctx = canvas.getContext("2d")!;
    ctx.fillStyle = "#fff";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.translate(canvas.width / 2, canvas.height / 2);
    ctx.rotate((rotation * Math.PI) / 180);
    ctx.filter = `brightness(${brightness}%)`;
    const quarter = Math.abs(rotation) % 180 === 90,
      iw = quarter ? im.height : im.width,
      ih = quarter ? im.width : im.height;
    // 원본 비율 그대로 칸 안에 다 들어가게(남는 곳은 흰 바탕). 확대하면 그만큼 잘린다.
    const scale = Math.min(canvas.width / iw, canvas.height / ih) * zoom;
    ctx.drawImage(
      im,
      (-im.width * scale) / 2,
      (-im.height * scale) / 2,
      im.width * scale,
      im.height * scale,
    );
    save(canvas.toDataURL("image/jpeg", 0.9));
    notify("편집한 이미지를 문서에 적용했어요.");
    close();
  };
  return (
    <div className="page image-editor-page">
      <PageHeader
        title="문서 이미지 편집"
        description="원본 제품 사진은 유지하고, 이 문서에서 사용할 이미지만 편집해요."
        actions={<Button onClick={close}>닫기</Button>}
      />
      <div className="split">
        <div
          style={{
            aspectRatio: aspect.replace(":", "/"),
            overflow: "hidden",
            background: "#eee",
            display: "grid",
            placeItems: "center",
          }}
        >
          {image ? (
            <img
              src={image}
              alt="편집 중인 이미지"
              style={{
                width: "100%",
                height: "100%",
                objectFit: "contain",
                background: "var(--ax-photo-bg, #fff)",
                transform: `rotate(${rotation}deg) scale(${zoom})`,
                filter: `brightness(${brightness}%)`,
              }}
            />
          ) : (
            <span>이미지를 선택해 주세요.</span>
          )}
        </div>
        <div className="card stack">
          <label className="btn">
            이미지 선택
            <input
              className="sr-only"
              aria-label="편집 이미지 선택"
              type="file"
              accept="image/*"
              onChange={async (e) => {
                if (e.target.files?.[0])
                  try {
                    setImage(await fileData(e.target.files[0]));
                  } catch (err) {
                    notify((err as Error).message);
                  }
              }}
            />
          </label>
          <label className="field">
            <span>자르기 비율</span>
            <select value={aspect} onChange={(e) => setAspect(e.target.value)}>
              {["1:1", "4:3", "3:4", "16:9"].map((a) => (
                <option key={a}>{a}</option>
              ))}
            </select>
          </label>
          <Button onClick={() => setRotation((r) => r + 90)}>
            오른쪽으로 90° 회전
          </Button>
          <label className="field">
            <span>확대 {zoom.toFixed(1)}배</span>
            <input
              type="range"
              min="1"
              max="3"
              step=".1"
              value={zoom}
              onChange={(e) => setZoom(Number(e.target.value))}
            />
          </label>
          <label className="field">
            <span>밝기 {brightness}%</span>
            <input
              type="range"
              min="50"
              max="150"
              value={brightness}
              onChange={(e) => setBrightness(Number(e.target.value))}
            />
          </label>
          <Button
            onClick={() => {
              setRotation(0);
              setZoom(1);
              setBrightness(100);
              setAspect("1:1");
            }}
          >
            편집 초기화
          </Button>
          <Button primary disabled={!image} onClick={commit}>
            문서에 적용
          </Button>
        </div>
      </div>
    </div>
  );
}
