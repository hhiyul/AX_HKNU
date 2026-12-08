import { ImagePlus, ImageIcon, Pencil, Trash2 } from "lucide-react";
import { Button, fileData } from "./components";
import type { Fields } from "./model";
export interface DocumentImage {
  id: string;
  src: string;
  name: string;
  productId?: string;
}
export function readDocumentImages(
  fields: Fields,
  fallback: DocumentImage[] = [],
): DocumentImage[] {
  try {
    if (fields.documentImages !== undefined) {
      const a = JSON.parse(fields.documentImages);
      if (Array.isArray(a))
        return a.filter(
          (i) => i && typeof i.src === "string" && typeof i.id === "string",
        );
    }
  } catch {}
  return fields.image
    ? [{ id: "document-image", src: fields.image, name: "문서 이미지" }]
    : fallback;
}
export default function DocumentImages({
  fields,
  fallback,
  change,
  edit,
  notify,
}: {
  fields: Fields;
  fallback: DocumentImage[];
  change: (k: string, v: string) => void;
  edit: () => void;
  notify: (s: string) => void;
}) {
  const images = readDocumentImages(fields, fallback),
    selected =
      images.find((i) => i.id === fields.selectedDocumentImage) || images[0];
  const select = (id: string) => {
    change("documentImages", JSON.stringify(images));
    change("selectedDocumentImage", id);
  };
  return (
    <div className="document-image-gallery">
      <div className="document-image-grid">
        {images.map((image, i) => (
          <button
            key={image.id}
            aria-pressed={image.id === selected?.id}
            onClick={() => select(image.id)}
          >
            <img src={image.src} alt={image.name} />
            <span>
              {i === 0 ? "대표 이미지" : "추가 이미지"}
              {image.id === selected?.id ? " · 선택됨" : ""}
            </span>
          </button>
        ))}
        {!images.length && (
          <div className="document-image-empty">
            <ImageIcon size={24} />
            <strong>문서에 사용할 사진을 추가해 주세요.</strong>
            <p>연결한 제품 사진이 있으면 여기에서 선택할 수 있어요.</p>
          </div>
        )}
      </div>
      <div className="row">
        <label className="btn">
          <ImagePlus size={15} />
          이미지 추가
          <input
            className="sr-only"
            aria-label="문서 이미지 추가"
            type="file"
            multiple
            accept="image/*"
            onChange={async (e) => {
              try {
                const added = await Promise.all(
                  Array.from(e.target.files || []).map(async (f) => ({
                    id: crypto.randomUUID(),
                    src: await fileData(f),
                    name: f.name,
                  })),
                );
                change("documentImages", JSON.stringify([...images, ...added]));
                if (added[0]) change("selectedDocumentImage", added[0].id);
              } catch (err) {
                notify((err as Error).message);
              }
            }}
          />
        </label>
        <Button
          disabled={!selected}
          onClick={() => {
            if (selected) {
              select(selected.id);
              change("image", selected.src);
              edit();
            }
          }}
        >
          <Pencil size={15} />
          선택 이미지 편집
        </Button>
        <Button
          disabled={!selected}
          onClick={() => {
            change(
              "documentImages",
              JSON.stringify(images.filter((i) => i.id !== selected?.id)),
            );
            change(
              "selectedDocumentImage",
              images.find((i) => i.id !== selected?.id)?.id || "",
            );
            change("image", "");
          }}
        >
          <Trash2 size={15} />
          선택 이미지 제외
        </Button>
      </div>
    </div>
  );
}
