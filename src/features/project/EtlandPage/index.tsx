import {
  CaseGallery,
  CaseGroup,
  CaseHeading,
  CaseImage,
  CaseScope,
  CaseStudyPage,
} from "../CaseStudyPage";
import { Caption } from "../components/Caption";
import { Closing } from "../components/Closing";
import { ContributionList } from "../components/ContributionList";
import { DescriptionCard } from "../components/DescriptionCard";
import { Step } from "../components/Step";

export function EtlandPage() {
  return (
    <CaseStudyPage
      slug={"etland"}
      title={"전자랜드 영업·고객관리 플랫폼"}
      description={
        "매장 직원이 태블릿으로 고객을 상담하며 상품별 혜택을 비교하고, 관리자가 상담 내역과 영업 정책을 관리하는 영업지원 서비스입니다.\n메인 퍼블리셔로서 컴포넌트부터 주요 Tablet·Mobile·Admin  적응형 화면을 담당했습니다"
      }
      summary={[
        {
          title: "핵심 기여",
          items: [
            {
              label: "병렬 개발에 필요한 화면을 템플릿으로 제작",
              description:
                "반복이 많은 캐시백 메뉴 3종과 다른 메뉴의 대표 화면 10개를 개발 순서에 맞춰 전달",
              variant: "stacked",
            },
            {
              label: "상품 비교·재고 확인·출력물에 필요한 구조 구현",
              description:
                "상품 행의 혜택 비교, 재고 표의 상세 펼침, 고객용 상담서·견적서 A4 출력 구현",
              variant: "stacked",
            },
            {
              label: "기획서 버전과 화면 ID, HTML를 정리하여 배포",
              description:
                "기획·디자인·개발이 같은 목록에서 기획서 버전과 구현 파일, 수정 이력을 확인할 수 있도록 정리",
              variant: "stacked",
            },
          ],
        },
        {
          title: "구현 결과",
          items: [
            {
              label: "담당 화면",
              description: "Tablet(modal 제외)·Mobile·Admin 화면",
              count: "149개",
              variant: "metric",
            },
            {
              label: "업무 예시 화면 및 템플릿",
              description: "캐시백 · 상품 조회 · 판매상담 · 고객관리",
              count: "13개",
              variant: "metric",
            },
            {
              label: "공통 컴포넌트 구현 및 가이드 작성",
              description:
                "버튼·입력·선택 요소, 탭·메뉴, 테이블, 캘린더, Chart 등",
              count: "26개",
              variant: "metric",
            },
          ],
        },
      ]}
      info={[
        { label: "기간", value: "2022.09 ~ 2022.11" },
        {
          label: "프로젝트 인원",
          value: "기획 2 · 디자인 2 · 퍼블리셔 2 · 개발 4",
        },
        { label: "퍼블리싱 기여도", value: "약 75%" },
        {
          label: "사용 기술",
          value: "HTML · SCSS · JavaScript · JQuery · Chart.js · RealGrid",
        },
      ]}
      banners={[
        "전자랜드 영업·고객관리 플랫폼 소개",
        "고객 등록과 상담 정보 확인",
        "상품 검색과 가용 재고 확인",
        "혜택 비교와 상담서·견적서 작성",
        "배송 정보와 결제 수단",
        "모바일에서 행사 등록과 승인",
      ]}
      nextTitle={"Plango"}
      nextHref={"/projects/plango"}
      sections={[
        {
          id: "context",
          number: "01",
          label: "서비스 소개",
          content: (
            <>
              <CaseHeading
                tag={"01 / CONTEXT"}
                title={"매장에서 상품별 혜택을 비교하는 판매상담 플랫폼"}
                description={
                  "매장 직원은 고객이 찾는 상품의 재고와 적용 가능한 혜택을 확인하고, 여러 상품의 견적을 비교하며 상담합니다.\n고객 조회부터 상담 기록, 주문과 배송 확인까지 한 서비스에서 이어지도록 업무 화면을 구축했습니다."
                }
              />
              <CaseGallery columns={3} flow>
                <Step
                  title={"판매 전"}
                  description={"고객·상품·재고조회"}
                  point={true}
                  pointSize={"lg"}
                />
                <Step
                  title={"상담 중"}
                  description={"혜택 확인·견적 작성"}
                  point={true}
                  pointSize={"lg"}
                />
                <Step
                  title={"판매 후"}
                  description={"주문·배송·정산 확인"}
                  point={true}
                  pointSize={"lg"}
                />
              </CaseGallery>
              <Caption title={"태블릿·PC의 상담 화면과 모바일 화면"}>
                {
                  "매장에서는 태블릿을 들고 고객을 응대하므로 상담과 입력 기능을 태블릿에 맞춰 구현했습니다.\nPC는 같은 HTML을 사용하고, 모바일은 외부에서 필요한 조회,등록,승인 업무를 중심으로 화면을 따로 구성했습니다."
                }
              </Caption>
              <CaseScope
                title={"퍼블리싱 담당 범위"}
                highlight={
                  "공통 컴포넌트 100% · 화면/모달 149개 · 업무 템플릿 13개 구현"
                }
                items={[
                  {
                    label: "태블릿·PC",
                    description:
                      "일반 업무 화면과 공통 컴포넌트 전담 · 그 중 모달 영역 제외",
                    count: "88/164개",
                    variant: "point",
                  },
                  {
                    label: "모바일",
                    description:
                      "모바일 컴포넌트 · 전용 업무 화면 · 모달 전체 전담",
                    count: "48개",
                  },
                  {
                    label: "어드민",
                    description:
                      "권한·메뉴·사용자·공지·카탈로그·로그 관리 화면 전담.",
                    count: "13개",
                  },
                  {
                    label: "태블릿 모달",
                    description: "프로젝트 인원 중 다른 퍼블리셔 담당",
                    count: "76/164개",
                  },
                ]}
                note={
                  "모든 영역은 적응형으로 구현. 화면 비율은 보관 HTML 파일 기준이며, 태블릿 업무 화면과 업무 모달을 합산했습니다."
                }
              />
            </>
          ),
        },
        {
          id: "process",
          number: "02",
          label: "병렬 개발과 템플릿",
          content: (
            <>
              <CaseHeading
                tag={"02 / PROCESS"}
                title={"병렬 개발을 위한 진행 방식"}
                description={
                  "기획서와 디자인 시안이 여러 차례 변경되면서 화면과 컴포넌트를 미리 완성해 둘 수 있는 범위가 제한되었습니다.\n일정에 맞춰 먼저 전달할 화면과 진행 방법을 조율했습니다."
                }
              />
              <CaseGallery columns={2}>
                <DescriptionCard title={"퍼블리셔"} variant={"steps"}>
                  <Step
                    number={"01"}
                    title={"공통 컴포넌트 준비"}
                    description={"기획·시안 변경에 맞춰 공통 UI 정리"}
                  />
                  <Step
                    number={"02"}
                    title={"기준·대표 화면 우선 전달"}
                    description={"캐시백 3종부터, 이후 메뉴별 예시 제공"}
                  />
                  <Step
                    number={"03"}
                    title={"메뉴별 화면 완성·전달"}
                    description={"기획서에 맞춰 개별 화면 구현 후 순차 전달"}
                  />
                </DescriptionCard>
                <DescriptionCard title={"개발자 3명"} variant={"steps"}>
                  <Step
                    number={"01"}
                    title={"화면 구현 전 기능 개발"}
                    description={"각자 맡은 메뉴의 선행 작업부터 착수"}
                  />
                  <Step
                    number={"02"}
                    title={"전달받은 기준 화면 확인"}
                    description={
                      "캐시백은 기준 화면 활용 · 그 외 메뉴의 예시는 필요할 때 참고"
                    }
                  />
                  <Step
                    number={"03"}
                    title={"각 메뉴의 화면 개발"}
                    description={"캐시백 템플릿과 전달받은 화면에 기능 연결"}
                  />
                </DescriptionCard>
              </CaseGallery>
              <CaseGroup
                title={"캐시백 템플릿 3종이 대응한 화면 구조"}
                description={
                  "캐시백은 정책마다 다루는 값은 달라도 목록에서 검색하고, 등록하거나 상세 내용을 조회하는 순서가 가장 많이 반복됐습니다.\n시안이 확정된 캐시백을 골라 세 가지 구조를 먼저 만들었습니다."
                }
              >
                <CaseGallery columns={3}>
                  <CaseImage
                    src={"/assets/pages/etland/cashback-list.png"}
                    width={444}
                    height={340}
                    title={"목록·검색"}
                    caption={
                      "검색·입력·조회 구조와 예시 데이터가 들어간 표를 제공\n조건 접기·펼치기와 페이지 이동 제공"
                    }
                    alt={"캐시백 목록과 상세 검색"}
                  />
                  <CaseImage
                    src={"/assets/pages/etland/cashback-edit.png"}
                    width={444}
                    height={340}
                    title={"등록·수정"}
                    caption={
                      "행사·모델 탭에 입력 항목을 구성\n취소·임시 저장·등록 버튼 배치"
                    }
                    alt={"캐시백 등록 폼과 행사·모델 탭"}
                  />
                  <CaseImage
                    src={"/assets/pages/etland/cashback-detail.png"}
                    width={444}
                    height={340}
                    title={"조회·상세"}
                    caption={
                      "등록한 행사 정보를 읽기 전용으로 배치\n복사·수정·삭제 버튼 제공"
                    }
                    alt={"등록한 캐시백 행사 상세 화면"}
                  />
                </CaseGallery>
                <Caption
                  title={"3개 기준 템플릿  →  39개 개발 화면의 구조에 대응"}
                >
                  {"목록·검색형 8개 , 등록·수정형 23개 , 조회·상세형 8개"}
                </Caption>
              </CaseGroup>
              <CaseGroup
                title={"다른 메뉴의 개발을 돕기 위한 대표 화면 10개"}
                description={
                  "캐시백 외 메뉴는 화면별 구성이 달라 대표 화면을 먼저 제공했습니다. 개발자가 필요할 때 참고할 수 있도록 하고,\n이후 기획서에 맞춰 각 화면을 완성해 순차적으로 전달했습니다."
                }
              >
                <ContributionList
                  label={"상품 조회 · 판매상담 · 상담 템플릿"}
                  description={
                    "상품 조회, 일반·기업 상담, 상담 내역, 템플릿 조회·수정"
                  }
                  count={"7개"}
                  variant={"point"}
                />
                <ContributionList
                  label={"고객 조회 · 등록 · 상세"}
                  description={""}
                  count={"3개"}
                  variant={"point"}
                />
              </CaseGroup>
            </>
          ),
        },
        {
          id: "workflow",
          number: "03",
          label: "업무별 레이아웃",
          content: (
            <>
              <CaseHeading
                tag={"03 / WORKFLOW UI"}
                title={"업무에 맞춘 화면과 인쇄 레이아웃"}
                description={
                  "판매 상담과 재고 조회에는 한 화면에서 많은 정보를 비교할 수 있는 구조가 필요했습니다.\n고객에게 전달할 판매상담서·견적서는 실제 종이 규격과 날인 공간을 고려하여 구현했습니다."
                }
              />
              <CaseGroup
                title={"상품별 금액과 혜택을 비교하는 상담 화면"}
                description={
                  "상담 중 상품의 단가·수량·최종혜택가를 함께 확인할 수 있도록 한 행에 배치했습니다.\n캐시백은 합계로 먼저 보여주고, 필요할 때 상세 항목을 펼쳐 상품별 혜택과 지급 불가 사유를 비교하도록 구성했습니다."
                }
              >
                <CaseGallery tone="neutral">
                  <CaseImage
                    src={"/assets/pages/etland/benefits-summary.png"}
                    width={549}
                    height={256}
                    title={"접힌 상태 · 상품별 캐시백 합계"}
                    caption={"단가·수량을 고칠 때 상품 행에서 바로 입력"}
                    alt={"상품별 캐시백 합계와 수량 입력란"}
                  />
                  <CaseImage
                    src={"/assets/pages/etland/benefits-detail.png"}
                    width={549}
                    height={256}
                    title={"펼친 상태 · 혜택을 구성하는 다섯 항목"}
                    caption={"혜택별 금액과 지급 불가 사유를 상품별로 확인"}
                    alt={"캐시백 항목별 금액과 지급 조건"}
                  />
                </CaseGallery>
              </CaseGroup>
              <CaseGroup
                title={"합계와 상세를 함께 확인하는 재고 화면"}
                description={
                  "물류센터와 주변 지점의 재고는 합계로 먼저 확인하고, 상세 수량이 필요할 때 해당 행에서 펼칠 수 있도록 구성했습니다.\n합계와 상세가 같은 열에 놓여 재고 항목별 수량을 비교할 수 있습니다."
                }
              >
                <CaseGallery tone="neutral">
                  <CaseImage
                    src={"/assets/pages/etland/stock-summary.png"}
                    width={549}
                    height={256}
                    title={"접힌 상태 · 물류센터와 주변지점 합계"}
                    alt={"물류센터와 주변 지점의 재고 합계"}
                  />
                  <CaseImage
                    src={"/assets/pages/etland/stock-detail.png"}
                    width={549}
                    height={256}
                    title={"펼친 상태· 센터별 수량을 같은 열에서 확인"}
                    alt={"같은 열에서 펼쳐 본 센터별 재고"}
                  />
                </CaseGallery>
              </CaseGroup>
              <CaseGroup
                title={"고객에게 전달하는 출력 문서"}
                description={
                  "개인 판매상담서와 기업 견적서를 A4 용지 규격에 맞춰 구성했습니다. 기업 견적서에는 실제 지점명판 크기인 90 × 55mm를 고려해 날인 공간을 확보했습니다.\n출력 시 여백·레이아웃·폰트·배경색이 의도한 대로 표시되는지 확인하고 인쇄용 스타일을 조정했습니다."
                }
              >
                <CaseGallery columns={3} tone="neutral">
                  <CaseImage
                    src={"/assets/pages/etland/print-consultation.png"}
                    width={361}
                    height={376}
                    title={"판매상담서"}
                    alt={"A4 판매상담서"}
                  />
                  <CaseImage
                    src={"/assets/pages/etland/print-quote.png"}
                    width={361}
                    height={376}
                    title={"기업용 견적서"}
                    alt={"지점명판 공간을 둔 기업용 견적서"}
                  />
                  <CaseImage
                    src={"/assets/pages/etland/print-browser.png"}
                    width={361}
                    height={376}
                    title={"브라우저 출력"}
                    alt={"브라우저에서 확인한 A4 출력 미리보기"}
                  />
                </CaseGallery>
              </CaseGroup>
            </>
          ),
        },
        {
          id: "delivery",
          number: "04",
          label: "기획 변경 추적",
          content: (
            <>
              <CaseHeading
                tag={"04 / DELIVERY LOG"}
                title={"모든 직군이 함께 확인하는 화면별 기준"}
                description={
                  "기획서와 화면 파일의 변경 내용은 이메일로 전달했습니다. 하지만 화면이 수십 개이고 메뉴마다 반영된 기획서 버전이 달라, 메시지만으로 각 파일의 상태를 다시 찾기 어려웠습니다.\n그래서 화면별로 기획서 버전·화면 ID·HTML·수정일을 연결한 목록을 만들었습니다."
                }
              />
              <CaseGroup
                title={"화면별 기획서와 HTML"}
                description={
                  "한 메뉴 안에서도 화면마다 반영된 기획서 버전이 다르고, 화면 ID와 HTML이 일대일로 대응하지 않아 이를 중점으로 연결했습니다.\n기획자는 요청한 변경 사항이 반영됐는지, 디자이너는 시안이 화면에 어떻게 구현됐는지 확인할 수 있도록 했습니다.\n개발자도 같은 목록에서 작업 기준이 된 기획서 버전과 HTML 파일을 찾을 수 있었습니다."
                }
              >
                <CaseGallery columns={1} tone="neutral">
                  <CaseImage
                    src={"/assets/pages/etland/delivery-log.png"}
                    width={1186}
                    height={388}
                    alt={
                      "기획서 버전과 화면 ID, HTML 파일, 수정일을 연결한 목록"
                    }
                  />
                </CaseGallery>
              </CaseGroup>
              <DescriptionCard
                title={"화면별 파일 목록에서 확인하는 정보"}
                variant={"steps"}
              >
                <Step
                  number={"01"}
                  title={"화면 ID가 없는 페이지"}
                  description={
                    "기획서에 ID가 없는 판매상담서·견적서도 화면명과 HTML로 기록\n화면 ID 없이도 해당 파일 확인 가능"
                  }
                />
                <Step
                  number={"02"}
                  title={"여러 화면 ID가 연결된 HTML"}
                  description={
                    "판매상담·배송·결제의 화면 ID 3개를 한 행에 연결\n탭으로 구현된 페이지 확인 가능"
                  }
                />
                <Step
                  number={"03"}
                  title={"화면별 기획서 버전과 수정 이력"}
                  description={
                    "화면마다 반영한 기획서명·버전·최종 수정일 기록\n수정일이 없는 화면은 최초 전달 후 수정 이력이 없는 것으로 구분"
                  }
                />
                <Step
                  number={"04"}
                  title={"최신 기획서의 반영 여부"}
                  description={
                    "목록의 기획서 버전과 최신 배포본을 비교해 반영 여부 확인\n미반영 화면은 전달 시점을 문의하고 다음 작업 순서 조율"
                  }
                />
                <p>
                  {
                    "기획·디자인·개발이 같은 목록에서 화면별 기획서와 수정 이력 확인"
                  }
                </p>
              </DescriptionCard>
            </>
          ),
        },
        {
          id: "result",
          number: "05",
          label: "성과",
          content: (
            <>
              <CaseHeading
                tag={"05 / RESULT"}
                title={"업무 화면 구현과 협업을 위한 전달"}
              />
              <CaseGroup
                title={"담당 화면과 공통 UI 구축"}
                description={
                  ".태블릿·PC 일반 업무 화면, 모바일·어드민 화면과 공통 컴포넌트를 구현했습니다."
                }
              />
              <CaseGroup
                title={"병렬 개발을 위한 화면 전달"}
                description={
                  "캐시백 기준 화면 3종과 다른 메뉴의 대표 화면 10개를 제공하고, 이후 개별 화면을 순차 전달했습니다."
                }
              />
              <CaseGroup
                title={"업무에 맞춘 화면과 출력 문서"}
                description={
                  "상품별 혜택과 재고 상세를 비교하는 화면, A4 규격과 명판 크기를 고려한 출력 레이아웃을 구현했습니다."
                }
              />
              <CaseGroup
                title={"모든 직군이 확인하는 파일 목록"}
                description={
                  "기획·디자인·개발이 같은 구현 화면을 확인할 수 있도록 기획서 버전과 HTML, 수정 이력을 연결했습니다."
                }
              />
            </>
          ),
        },
        {
          id: "closing",
          content: (
            <Closing>
              {
                "화면을 사용하는 사람의 업무뿐 아니라, 다음 작업자가 필요한 화면을 언제 어떻게 받을지도 함께 살피게 됐습니다."
              }
            </Closing>
          ),
        },
      ]}
    />
  );
}
