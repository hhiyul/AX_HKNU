import { useState } from "react";
import {
  Button,
  Field,
  PageHeader,
  PageActions,
  fileData,
  download,
} from "./components";
import { brandEntries, type Store, type Fields } from "./model";
export function DocumentSetup({
  screen,
  state,
  fields,
  setField,
  go,
}: {
  screen: string;
  state: Store;
  fields: Fields;
  setField: (k: string, v: string) => void;
  go: (id: string) => void;
}) {
  const brand = state.brands.find((b) => b.id === state.activeBrandId);
  if (screen === "179:27912")
    return (
      <div className="page form-page">
        <PageHeader
          title="새 문서"
          description="작성할 문서의 양식을 선택하세요."
        />
        <div className="split">
          {[
            [
              "펀딩 상세페이지",
              "리워드와 제작·배송 정보를 후원자에게 소개해요.",
            ],
            [
              "프로젝트 사업계획서",
              "이번 프로젝트의 목표·실행 계획·예산을 정리해요.",
            ],
            [
              "브랜드 사업계획서",
              "브랜드의 방향과 고객·사업 운영 계획을 정리해요.",
            ],
            ["SNS 글", "제품과 작업 소식을 짧은 게시글과 해시태그로 전해요."],
          ].map(([t, description]) => (
            <button
              className="card native-choice"
              aria-pressed={fields.양식 === t}
              onClick={() => setField("양식", t)}
              key={t}
            >
              <h3>{t}</h3>
              <p>{description}</p>
            </button>
          ))}
        </div>
        <Button
          primary
          disabled={!fields.양식}
          onClick={() =>
            go(fields.양식 === "SNS 글" ? "179:22547" : "179:27961")
          }
        >
          {fields.양식 === "SNS 글" ? "다음: 작성 설정" : "다음: 제품 선택"}
        </Button>
      </div>
    );
  return (
    <div className="page form-page">
      <PageHeader
        title="문서에 사용할 제품 선택"
        description={fields.양식 || "펀딩 상세페이지"}
      />
      {brandEntries(state, "product").map((e) => (
        <label className="card row" key={e.id}>
          <input
            type="checkbox"
            checked={(fields.productIds || "").split(",").includes(e.id)}
            onChange={(ev) => {
              const a = (fields.productIds || "").split(",").filter(Boolean);
              setField(
                "productIds",
                ev.target.checked
                  ? [...a, e.id].join(",")
                  : a.filter((x) => x !== e.id).join(","),
              );
            }}
          />
          {e.name}
        </label>
      ))}
      {!brandEntries(state, "product").length && (
        <p>등록한 제품이 없어요. 제품 없이 초안을 시작할 수도 있어요.</p>
      )}
      <Field
        label="문서 제목"
        value={fields.문서명 || ""}
        onChange={(v) => setField("문서명", v)}
      />
      <PageActions>
        <Button onClick={() => go("179:27912")}>이전</Button>
        <Button
          primary
          onClick={() => {
            if (!fields.문서명)
              setField(
                "문서명",
                `${brand?.name} ${fields.양식 || "펀딩 상세페이지"}`,
              );
            go(
              fields.양식 === "프로젝트 사업계획서"
                ? "179:28343"
                : fields.양식 === "브랜드 사업계획서"
                  ? "179:28463"
                  : fields.양식 === "SNS 글"
                    ? "179:22592"
                    : "179:28124",
            );
          }}
        >
          작성 시작
        </Button>
      </PageActions>
    </div>
  );
}
export function SnsEditor({
  fields,
  setField,
  save,
  back,
  notify,
}: {
  fields: Fields;
  setField: (k: string, v: string) => void;
  save: () => void;
  back: () => void;
  notify: (s: string) => void;
}) {
  return (
    <div className="page form-page">
      <PageHeader
        title="SNS 글 편집"
        actions={<Button onClick={back}>대화로 돌아가기</Button>}
      />
      <Field
        label="SNS 본문"
        value={fields["SNS 본문"] || ""}
        onChange={(v) => setField("SNS 본문", v)}
        multiline
      />
      <Field
        label="해시태그"
        value={fields.해시태그 || ""}
        onChange={(v) => setField("해시태그", v)}
      />
      <label className="btn">
        게시 이미지 선택
        <input
          type="file"
          accept="image/*"
          onChange={async (e) => {
            if (e.target.files?.[0])
              try {
                setField("image", await fileData(e.target.files[0]));
              } catch (err) {
                notify((err as Error).message);
              }
          }}
        />
      </label>
      {fields.image && (
        <img
          src={fields.image}
          alt="게시 이미지"
          className="photo-fit"
          style={{ width: 276, height: 276 }}
        />
      )}
      <PageActions>
        <Button
          onClick={() =>
            navigator.clipboard
              .writeText(
                [fields["SNS 본문"], fields.해시태그]
                  .filter(Boolean)
                  .join("\n\n"),
              )
              .then(() => notify("복사했어요."))
          }
        >
          본문·해시태그 복사
        </Button>
        <Button primary onClick={save}>
          문서에 저장
        </Button>
      </PageActions>
    </div>
  );
}
