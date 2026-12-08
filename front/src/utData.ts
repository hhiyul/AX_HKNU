import type { Store, Fields, Kind, Entry } from "./model.ts";
import { sampleBrands } from "./sampleContent.ts";
import { addDays } from "./workspaceData.ts";
export const SAMPLE_DATA_VERSION = 4;
const date = (day: string, hour = 2) =>
  `${day}T${String(hour).padStart(2, "0")}:00:00Z`;
/** One-time sample upgrade. User-created data and edited sample records are retained. */
export function withUtBrands(s: Store): Store {
  if ((s.sampleDataVersion || 0) >= SAMPLE_DATA_VERSION) return s;
  const brands = s.brands.map((b) => ({ ...b, fields: { ...b.fields } })),
    entries = [...s.entries];
  sampleBrands.forEach((b, i) => {
    const brandId = `ut-brand-${i + 1}`;
    if (!brands.some((x) => x.id === brandId))
      brands.push({
        id: brandId,
        name: b.name,
        author: b.author,
        fields: {
          브랜드명: b.name,
          작가명: b.author,
          "작업 분야": b.category,
          "한 줄 소개": b.intro,
          주요고객: b.customer,
          브랜드말투: b.voice,
          브랜드이야기: b.story,
          brandColors: JSON.stringify(
            i === 0
              ? ["#e9e0d2", "#484848"]
              : i === 1
                ? ["#484848", "#ffffff"]
                : i === 2
                  ? ["#9aab93", "#e5d7bd"]
                  : ["#8b5e3c", "#352620"],
          ),
        },
      });
    else {
      const existing = brands.find((x) => x.id === brandId)!;
      existing.fields = {
        브랜드말투: b.voice,
        브랜드이야기: b.story,
        ...existing.fields,
        주요고객:
          existing.fields.주요고객 ===
          "자신의 취향과 오래 쓰는 물건을 소중히 여기는 사람"
            ? b.customer
            : existing.fields.주요고객 || b.customer,
      };
    }
    const id = (kind: Kind, n: number) =>
      `${brandId}-${kind}${n ? `-${n + 1}` : ""}`;
    const add = (
      kind: Kind,
      n: number,
      name: string,
      fields: Fields,
      status: string,
      project?: number,
      modified = "2026-12-08",
    ) => {
      const entry: Entry = {
        id: id(kind, n),
        brandId,
        projectId: project === undefined ? undefined : id("project", project),
        kind,
        name,
        fields,
        status,
        created: date("2026-11-16", 1),
        updated: date(modified, 2 + (n % 7)),
      };
      const index = entries.findIndex((x) => x.id === entry.id);
      let decorated = entry;
      if (kind === "schedule") {
        const commonIndex =
          project === undefined ? n - b.projects.length * 8 : -1;
        const colors = [
          "lavender",
          "sand",
          "rose",
          "blue",
          "sage",
          "default",
          "lavender",
          "gray",
        ];
        const color =
          commonIndex >= 0
            ? [
                "blue",
                "sage",
                "sand",
                "gray",
                "rose",
                "lavender",
                "default",
                "blue",
                "sage",
                "gray",
              ][commonIndex]
            : colors[n % 8];
        const day = commonIndex === 2 ? "2026-12-09" : fields.날짜;
        const nextStatus =
          commonIndex === 0
            ? "예정"
            : commonIndex === 1
              ? "진행 중"
              : commonIndex === 2
                ? "완료"
                : status === "완료"
                  ? "완료"
                  : day <= "2026-12-11"
                    ? "진행 중"
                    : "예정";
        decorated = {
          ...entry,
          status: nextStatus,
          fields: { ...fields, 날짜: day, color, status: nextStatus },
        };
        const old = entries[index];
        const unchanged =
          old &&
          !old.deleted &&
          old.name === entry.name &&
          old.brandId === entry.brandId &&
          old.projectId === entry.projectId &&
          old.status === entry.status &&
          old.created === entry.created &&
          old.updated === entry.updated &&
          Object.keys(old.fields).length === Object.keys(entry.fields).length &&
          Object.entries(entry.fields).every(([k, v]) => old.fields[k] === v);
        if (index < 0) entries.push(decorated);
        else if (unchanged || (!old.updated && !old.deleted))
          entries[index] = decorated;
        // Edited/deleted schedules keep their user-selected color, status and content.
        return;
      }
      if (index < 0) entries.push(decorated);
      else if (!entries[index].updated && !entries[index].deleted)
        entries[index] = entry;
      else if (!entries[index].deleted)
        entries[index] = {
          ...entries[index],
          fields: { ...entry.fields, ...entries[index].fields },
        };
    };
    b.projects.forEach(([name, purpose, goal, description], j) => {
      const productIds = b.products
        .map((_, k) => (k % b.projects.length === j ? id("product", k) : ""))
        .filter(Boolean);
      add(
        "project",
        j,
        name,
        {
          프로젝트명: name,
          목적: purpose,
          목표: description,
          목표일: goal,
          소개: description,
          프로젝트설명: `${b.name}의 ${name} 작업입니다. ${description}`,
          productIds: productIds.join(","),
          필요한결과물: "상세페이지, SNS 글, 일정",
        },
        "등록 완료",
        undefined,
        j === 0 ? "2026-12-09" : "2026-12-07",
      );
    });
    b.products.forEach(([name, price, size, description], j) => {
      const made = 48 + (j % 4) * 12,
        sold = 8 + j * 2 + i;
      const history = [
        { mode: "sold", amount: sold - 2, date: date("2026-12-05", 3) },
        { mode: "sold", amount: 2, date: date("2026-12-09", 0) },
      ];
      add(
        "product",
        j,
        name,
        {
          제품명: name,
          소재: b.material,
          제작의도: description,
          제품설명: description,
          기본판매가: String(price),
          제작원가: String(Math.round((price * 0.38) / 100) * 100),
          initialStock: String(made),
          sold: String(sold),
          produced: "0",
          history: JSON.stringify(history),
          컬러: b.color,
          크기: size,
          사용방법: `${description}\n${i === 0 ? "전자레인지와 식기세척기를 사용할 수 있습니다. 직화와 오븐은 피해주세요." : i === 1 ? "착용 후 부드러운 천으로 닦고 밀봉해 보관해 주세요." : i === 2 ? "중성세제로 찬물에 단독 세탁하고 그늘에서 말려 주세요." : "물에 젖으면 마른 천으로 닦고 자연 건조해 주세요. 직사광선은 피해주세요."}`,
          제작기간: "주문 후 7~10영업일",
          최소주문수량: "1",
        },
        "등록 완료",
        j % b.projects.length,
        j === 0 ? "2026-12-09" : "2026-12-06",
      );
    });
    let doc = 0,
      schedule = 0,
      transaction = 0,
      chat = 0;
    b.projects.forEach(([project, purpose, goal, objective], j) => {
      const productIndex = j % b.products.length,
        [product, price, size, description] = b.products[productIndex];
      const link = { productIds: id("product", productIndex) };
      const texts = [
        {
          title: `${product} 소개`,
          type: "SNS 글",
          body: `${b.name}의 ${product}를 소개합니다.\n\n${description}\n${size} / ${price.toLocaleString()}원\n\n${project}에서 제작 과정과 주문 일정을 안내드릴게요. 궁금한 점은 메시지로 남겨 주세요.\n#${b.name.replaceAll(" ", "")} #${b.category.replaceAll(" ", "")} #${product.replaceAll(" ", "")}`,
        },
        {
          title: `${project} 실행 계획`,
          type: "프로젝트 사업계획서",
          body: `1. 작업 목표\n${objective}\n\n2. 고객과 제안\n${b.customer}에게 ${product}의 쓰임과 제작 방식을 구체적으로 전합니다.\n\n3. 실행 순서\n샘플 검수 → 제품 촬영 → 소개 문서 확인 → 주문 안내 → 포장·출고\n\n4. 일정과 확인 기준\n목표일 ${goal}. 제품 규격과 수량, 판매가, 제작 기간을 공개 전에 대조합니다.\n\n5. 비용\n재료비와 포장비를 별도로 기록하고 실제 주문 수량에 맞춰 생산량을 조정합니다.`,
        },
        {
          title: `${product} 제작·배송 안내`,
          type: "펀딩 상세페이지",
          body: `${project}\n\n${description}\n\n제품 구성\n${product} 1개 / ${size}\n소재: ${b.material}\n판매가: ${price.toLocaleString()}원\n\n제작과 배송\n${goal}에 주문 수량을 확인한 뒤 검수와 포장을 진행합니다. 주문 제작은 7~10영업일이 필요하며 변동이 생기면 먼저 안내합니다.\n\n관리와 교환\n수작업 특성상 크기와 결에 작은 차이가 있습니다. 수령 후 파손이나 제작상 문제가 있으면 사진과 함께 연락해 주세요.`,
        },
        {
          title: `${project} 작업실 소식`,
          type: "SNS 글",
          body: `이번 주 ${b.name} 작업실에서는 ${product}를 준비하고 있어요.\n\n${description}\n샘플의 마감과 포장 방식을 확인하며 ${goal} 일정을 맞추고 있습니다. 다음 소식에는 실제 사용 장면을 담아볼게요.\n\n#작업실기록 #${b.name.replaceAll(" ", "")}`,
        },
      ];
      texts.forEach((t, k) => {
        const review = j < 2 && k === 2,
          status = review
            ? "검토 필요"
            : k === 3 && j < 2
              ? "작성 중"
              : "작성 완료";
        add(
          "document",
          doc++,
          t.title,
          {
            ...link,
            양식: t.type,
            문서명: t.title,
            본문: t.body,
            이미지설명: `${product}의 전체 형태와 사용 장면을 보여주는 대표 사진을 준비합니다.`,
            제품한줄소개: description,
            제품소개: description,
            프로젝트소개: objective,
            사업개요: `${project}은 ${b.customer}를 위한 작업입니다. ${description}`,
            사업의목표: objective,
            제작과정: `${b.material}를 준비하고 샘플 검수 후 제작·마감·포장 순서로 진행합니다.`,
            배송안내: `${goal} 주문 수량 확정 후 7~10영업일 이내 순차 발송합니다.`,
            "SNS 본문": t.type === "SNS 글" ? t.body : "",
            내용: t.body,
            ...(review ? { reviewStatus: "검토 필요" } : {}),
          },
          status,
          j,
          j === 0 && k === 0
            ? "2026-12-09"
            : `2026-12-${String(6 + (k % 3)).padStart(2, "0")}`,
        );
      });
      const steps: [number, string, string][] = [
        [
          -20,
          `${product} 샘플 마감 확인`,
          "규격·색·마감 상태를 확인하고 수정할 부분을 사진으로 남깁니다.",
        ],
        [
          -16,
          `${project} 재료 발주`,
          "예상 제작 수량과 여유분을 계산하고 공급처의 납기를 확인합니다.",
        ],
        [
          -12,
          `${product} 사용 장면 촬영`,
          "대표 사진, 크기 비교, 실제 사용 장면을 나누어 촬영합니다.",
        ],
        [
          -8,
          `${project} 소개 문서 검토`,
          "가격·규격·제작 기간·교환 안내가 제품 정보와 일치하는지 대조합니다.",
        ],
        [
          -4,
          `${project} 주문 안내 게시`,
          "주문 마감과 배송 예정일을 SNS와 판매 페이지에 함께 안내합니다.",
        ],
        [
          0,
          `${project} 수량 확정`,
          "주문 내역과 제작 가능 수량을 대조하고 최종 수량을 기록합니다.",
        ],
        [
          3,
          `${product} 포장 검수`,
          "제품 상태와 구성품, 배송지를 확인한 뒤 송장 번호를 기록합니다.",
        ],
        [
          7,
          `${project} 발송 후 확인`,
          "배송 상태와 고객 문의를 확인하고 다음 제작에 반영할 내용을 정리합니다.",
        ],
      ];
      steps.forEach(([offset, title, content], k) => {
        const day = addDays(goal, offset),
          past = day < "2026-12-09";
        add(
          "schedule",
          schedule++,
          title,
          { 날짜: day, 내용: content, 담당자: b.author },
          past && !(j === 0 && k === 2) ? "완료" : "예정",
          j,
          day < "2026-12-09" ? day : "2026-12-08",
        );
      });
      const sale = price * (5 + j),
        paid = j % 3 === 0 ? sale : j % 3 === 1 ? Math.floor(sale * 0.5) : 0;
      add(
        "accounting",
        transaction++,
        `${product} ${purpose} 주문`,
        {
          유형: "수입",
          금액: String(sale),
          입금액: String(paid),
          날짜: `2026-12-${String(3 + (j % 6)).padStart(2, "0")}`,
          거래처: j % 2 ? "온라인 스토어" : "예약 주문",
          내용: `${product} ${5 + j}개 주문. ${project}에 연결된 판매 내역입니다.`,
        },
        paid === sale ? "입금 완료" : paid ? "부분 입금" : "미입금",
        j,
      );
      add(
        "accounting",
        transaction++,
        `${project} 재료·포장 발주`,
        {
          유형: "지출",
          금액: String(Math.round((sale * 0.32) / 100) * 100),
          입금액: "0",
          날짜: "2026-12-04",
          거래처: [
            "이천도재상",
            "종로 은재료상",
            "동대문 원단창고",
            "가죽공방 재료실",
          ][i],
          내용: `${b.material}와 완충재·배송 상자를 구입했습니다.`,
        },
        "지출",
        j,
      );
      add(
        "chat",
        chat++,
        `${project} 홍보 준비`,
        {
          messages: JSON.stringify([
            {
              role: "user",
              text: `${product}의 특징을 과장하지 않고 소개하려고 해요. ${project}에서 어떤 내용을 먼저 확인하면 좋을까요?`,
            },
            {
              role: "assistant",
              text: `${b.name}에서는 ${product}의 쓰임과 제작 방식을 먼저 보여주면 좋겠습니다.\n\n1. 제품 규격: ${size}\n2. 소재: ${b.material}\n3. 가격: ${price.toLocaleString()}원\n4. 제작·주문 일정: ${goal}\n\n${description}\n\n이 내용을 제품 정보와 맞춘 뒤 실제 사용 사진, 관리 방법, 주문 안내 순서로 정리해 보세요.`,
            },
          ]),
        },
        "등록 완료",
        j,
        j === 0 ? "2026-12-09" : "2026-12-07",
      );
    });
    // Brand-common work fills the current month as well as project milestones.
    const common: [string, string, string][] = [
      [
        "2026-12-09",
        "이번 주 주문·배송 문의 확인",
        "미답변 문의를 확인하고 출고일 변경이 필요한 주문을 정리합니다.",
      ],
      [
        "2026-12-09",
        "제품 재고와 온라인 수량 대조",
        "작업실 실재고와 판매 페이지의 재고를 대조합니다.",
      ],
      [
        "2026-12-11",
        "포장재 재고 점검",
        "완충재와 배송 상자의 남은 수량을 확인합니다.",
      ],
      [
        "2026-12-14",
        "12월 전반 판매 기록 정리",
        "취소·반품을 제외한 실제 판매 수량과 입금 내역을 확인합니다.",
      ],
      [
        "2026-12-16",
        "겨울 작업실 소식 발행",
        "이번 주 제작 과정과 배송 안내를 묶어 게시합니다.",
      ],
      [
        "2026-12-18",
        "작업 도구 정비",
        "자주 사용하는 도구의 상태를 확인하고 소모품을 교체합니다.",
      ],
      [
        "2026-12-21",
        "연말 배송 마감 공지",
        "택배 집하 일정과 주문 마감을 판매 채널에 안내합니다.",
      ],
      [
        "2026-12-24",
        "연말 고객 문의 확인",
        "배송 지연과 선물 포장 문의를 우선 확인합니다.",
      ],
      [
        "2026-12-28",
        "1월 제작 일정 조율",
        "재료 수급과 휴무일을 확인하고 다음 달 제작 일정을 정리합니다.",
      ],
      [
        "2026-12-30",
        "12월 매출·비용 마감",
        "판매 내역과 거래처 증빙을 대조하고 미입금 건을 확인합니다.",
      ],
    ];
    common.forEach(([day, title, content]) =>
      add(
        "schedule",
        schedule++,
        title,
        { 날짜: day, 내용: content, 담당자: b.author },
        "예정",
      ),
    );
    add(
      "document",
      doc++,
      `${b.name} 브랜드 소개`,
      {
        양식: "브랜드 사업계획서",
        사업개요: b.story,
        사업의목표:
          "제품 규격과 제작 기간을 일관되게 안내하고 수선·관리 정보를 제공해 재구매로 이어지는 고객 경험을 만듭니다.",
        본문: `${b.intro}\n\n${b.story}\n\n주요 고객\n${b.customer}\n\n브랜드가 지키는 기준\n소재와 규격, 가격, 제작 기간을 구체적으로 안내합니다. 관리와 수선 방법을 함께 전달해 오래 사용하는 경험을 만듭니다.`,
      },
      "작성 완료",
    );
    add(
      "document",
      doc++,
      `${b.name} 연말 배송 안내`,
      {
        양식: "SNS 글",
        본문: "12월 21일까지 결제한 재고 상품은 23일부터 순차 발송합니다. 주문 제작과 각인 상품은 별도 안내한 제작 기간을 확인해 주세요. 택배 사정으로 도착일을 보장하기 어려우니 선물 일정이 있다면 주문 전에 문의해 주세요.",
        "SNS 본문":
          "12월 21일까지 결제한 재고 상품은 23일부터 순차 발송합니다. 주문 제작 상품의 제작 기간은 개별 안내드려요. 선물 일정이 있다면 주문 전에 문의해 주세요.",
      },
      "작성 중",
    );
  });
  return {
    ...s,
    brands,
    entries,
    sampleDataVersion: SAMPLE_DATA_VERSION,
    activeBrandId: s.activeBrandId || brands[0]?.id || null,
  };
}
