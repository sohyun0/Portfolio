import {
  CaseComparison,
  CaseGallery,
  CaseGroup,
  CaseHeading,
  CaseImage,
  CaseScope,
  CaseSplit,
  CaseStudyPage,
} from "../CaseStudyPage";
import { Caption } from "../components/Caption";
import { Closing } from "../components/Closing";
import { DescriptionCard } from "../components/DescriptionCard";
import { ProjectTable } from "../components/ProjectTable";
import { Step } from "../components/Step";
import styles from "./style.module.css";
export function ClassCloudPage() {
  return (
    <CaseStudyPage
      slug={"classcloud"}
      title={"ClassCloud"}
      description={
        "공개 강의, 기업 맞춤 교육, 국비 지원 과정을 한곳에서 제공하는 교육 서비스입니다.\n수강생 화면 전체의 반응형 퍼블리싱과 강사·기업 담당자용 화면 구현을 단독으로 맡았습니다."
      }
      summary={[
        {
          title: "핵심 기여",
          items: [
            {
              label: "역할에 따른 화면 구조와 컴포넌트 구현",
              description:
                "수강생의 강의실, 강사의 강의 관리, 기업 담당자의 수강생 관리 UI 구현",
              variant: "stacked",
            },
            {
              label: "디자인 시스템 Type B를 학습 서비스의 공통 UI로 확장",
              description:
                "기초 스타일과 버튼 · 입력 요소를 가져와 ClassCloud 시안에 맞게 조정",
              variant: "stacked",
            },
            {
              label: "취소 · 교환 · 환불 흐름 제안 및 구현",
              description:
                "일부 상품만 처리하고도 주문 전체가 처리됐다고 오해할 수 있어,\n주문 상세에서 신청할 상품을 확인하고 선택하도록 제안 및 구현",
              variant: "stacked",
            },
          ],
        },
        {
          title: "구현 결과",
          items: [
            {
              label: "담당 화면",
              description: "수강생·강사·기업 담당자 화면",
              count: "3개 영역·88개",
              variant: "metric",
            },
            {
              label: "Page-type Modal",
              description: "단순 Alert·Confirm 제외",
              count: "28개",
              variant: "metric",
            },
            {
              label: "공통 컴포넌트 구현 및 가이드 작성",
              description: "버튼·입력 필드·탭·테이블·모달·시험 문항 UI 등",
              count: "22개",
              variant: "metric",
            },
          ],
        },
      ]}
      info={[
        { label: "기간", value: "2024.07 ~ 2025.01" },
        {
          label: "프로젝트 인원",
          value: "기획 2 · 디자인 1 · 퍼블리셔 2 · 개발 4",
        },
        { label: "퍼블리싱 기여도", value: "사용자 화면  100%" },
        {
          label: "사용 기술",
          value: "HTML · SCSS · JavaScript · Gsap · Swiper",
        },
      ]}
      banners={[
        "ClassCloud 온라인 교육 플랫폼. 공개 강의, 기업 맞춤 교육, 국비 지원 과정을 한곳에서 제공하는 학습 서비스.",
        "강의 선택부터 결제까지. 수강 조건과 교육비를 살피고 주문·결제 화면에서 최종 결제 금액을 확인합니다.",
        "진도 확인부터 학습 평가까지. 강의 목차에서 진도를 확인하고 강의실에서 학습 평가에 응시합니다.",
        "수강생 관리와 평가 채점. 강사는 수강생의 학습 현황을 살피고 제출된 답안을 확인해 채점합니다.",
      ]}
      nextTitle={"전자랜드"}
      nextHref={"/projects/etland"}
      sections={[
        {
          id: "context",
          number: "01",
          label: "서비스 소개",
          content: (
            <>
              <CaseHeading
                tag={"01 / CONTEXT"}
                title={"하나의 서비스, 네 가지 역할"}
                description={
                  "사내 교육 콘텐츠와 운영 경험을 바탕으로 교육 대상을 개인과 기업으로 넓힌 서비스입니다.\n강의 구매부터 수강·평가까지 이어지는 과정에서, 온라인·오프라인·실시간 라이브 강의의 차이와 과정별 지원·환급 조건, 사용자 역할에 따라 필요한 정보와 동작을 화면에 반영하는 것이 퍼블리싱의 핵심 과제였습니다."
                }
              />
              <ProjectTable
                caption={"ClassCloud 이용 역할"}
                accentLabels
                rows={[
                  {
                    id: "수강생",
                    label: "수강생",
                    line: "top",
                    cells: [
                      "온라인·오프라인·실시간 라이브 등 강의 방식에 따라 수강 화면을 구성하고, 평가·과제·토론 참여와 결과 확인을 지원",
                    ],
                  },
                  {
                    id: "강사",
                    label: "강사",
                    cells: [
                      "수강생이 참여한 평가·과제·토론을 제출물 확인과 채점 중심으로 보여주고, 토론 등록과 질문 답변을 지원",
                    ],
                  },
                  {
                    id: "기업 담당자",
                    label: "기업 담당자",
                    cells: [
                      "수강생을 등록·관리하고, 수강생별 학습 현황을 조회하는 데 필요한 정보를 제공",
                    ],
                  },
                  {
                    id: "서비스 관리자",
                    label: "서비스 관리자",
                    cells: [
                      "별도 어드민에서 강의·시험 문항 등록, 회원·홈페이지·주문·결제 관리",
                    ],
                  },
                ]}
                line={true}
              />
              <CaseScope
                title={"퍼블리싱 담당 범위"}
                highlight={"사용자 화면 퍼블리싱 100% 단독"}
                items={[
                  {
                    label: "수강생·서비스 공용",
                    description:
                      "강의 탐색·구매, 내 강의실, 마이페이지와 공용 화면 · 반응형",
                    count: "71개",
                    variant: "point",
                  },
                  {
                    label: "강사·기업 담당자 모듈",
                    description:
                      "수강생 관리, 평가·과제 채점, 토론 관리와 질문 답변 / 소속 수강생 관리, 수강 현황 조회, 결제 관리· 적응형",
                    count: "17개",
                  },
                  {
                    label: "페이지형 모달",
                    description:
                      "과제 결과·조회, 주문 취소·환불·교환, 배송지 관리 등",
                    count: "28개",
                  },
                  {
                    label: "기타 모달·안내·확인창",
                    description:
                      "짧은 업무 안내, 동의 및 인증 등 업무 모달 19개 · 안내창 22개 · 확인창 5개",
                    count: "46개",
                  },
                  {
                    label: "어드민",
                    description: "프로젝트 인원 중 다른 퍼블리셔 담당",
                    count: "-",
                  },
                ]}
              />
            </>
          ),
        },
        {
          id: "design-system",
          number: "02",
          label: "디자인 시스템 적용",
          content: (
            <>
              <CaseHeading
                tag={"02 / DESIGN SYSTEM"}
                title={"Type B를 기반으로 구축한 ClassCloud UI"}
                description={
                  "디자인 시스템의 Type B의 계산 함수와 유틸리티 클래스, 반복해서 사용되는 컴포넌트 구조를 가져왔습니다 .\n공통 UI의 기반이 갖춰져 있어 시안의 토큰을 적용하고 화면마다 달라지는 구성과 동작을 추가했습니다."
                }
              />

              <div className={styles.selectionExamples}>
                <CaseSplit>
                  <CaseGroup
                    title="아이콘과 문구를 분리해 선택 UI 확장"
                    description="label 안의 아이콘·문구를 분리해 아이콘형과 텍스트형으로 확장"
                  />
                  <CaseGallery columns={2}>
                    <CaseImage
                      src={"/assets/pages/classcloud/code-type-b.png"}
                      width={376}
                      height={119}
                      title={"기존 Type B"}
                      alt={"Type B · input 클래스에서 아이콘 모양과 위치 지정"}
                    />
                    <CaseImage
                      src={"/assets/pages/classcloud/code-classcloud.png"}
                      width={376}
                      height={119}
                      title={"ClassCloud"}
                      alt={"Class Cloud · label 내부 요소에서 아이콘 지정"}
                    />
                  </CaseGallery>
                </CaseSplit>
                <CaseSplit>
                  <CaseGroup
                    title="아이콘형 9종 · 텍스트형 2종"
                    description="크기·배치·선택 상태 제외"
                  />
                  <CaseGallery columns={2}>
                    <CaseImage
                      src={"/assets/pages/classcloud/type-b.png"}
                      width={384}
                      height={148}
                      title={"Type B 컴포넌트"}
                      alt={"Type B 아이콘 선택 컴포넌트"}
                    />
                    <CaseImage
                      src={"/assets/pages/classcloud/classcloud-ui.png"}
                      width={384}
                      height={148}
                      title={"ClassCloud 컴포넌트"}
                      alt={"ClassCloud 아이콘형 9종과 텍스트형 2종"}
                    />
                  </CaseGallery>
                </CaseSplit>
              </div>
              <ProjectTable
                caption={"Type B 재사용과 확장 범위"}
                headers={["구분", "Type B에서 가져온 것", "ClassCloud 적용"]}
                rows={[
                  {
                    id: "계산 함수",
                    label: "계산 함수",
                    cells: [
                      "단위 변환, 여백 값 생성, 열 너비 계산",
                      "여백은 2px 간격을 유지하고 상한을 40에서 100으로 확장",
                    ],
                  },
                  {
                    id: "유틸리티 클래스",
                    label: "유틸리티 클래스",
                    cells: [
                      "색상·글자·여백·정렬 클래스를 생성하는 방식",
                      "생성된 클래스를 HTML에서 조합해 여러 화면에 적용",
                    ],
                  },
                  {
                    id: "디자인 토큰",
                    label: "디자인 토큰",
                    cells: [
                      "색상·타이포그래피·간격·반경·아이콘 기준",
                      "공통 스타일에 ClassCloud 시안의 값과 아이콘을 적용",
                    ],
                  },
                  {
                    id: "공통 컴포넌트",
                    label: "공통 컴포넌트",
                    cells: [
                      "날짜·기간 선택, 툴팁, 탭, 셀렉트, 페이지네이션, 팝업의 기본 구조",
                      "기간 선택 캘린더를 강사 토론 등록의 시작일·종료일에 연결",
                    ],
                  },
                  {
                    id: "버튼·입력 필드",
                    label: "버튼·입력 필드",
                    cells: [
                      "버튼과 입력 필드의 공통 스타일과 상태 규칙",
                      "버튼은 높이 기준으로 세분화하고,입력 필드는 기본 규격을 1개에서 5개로 확장",
                    ],
                  },
                ]}
                line={false}
              />
            </>
          ),
        },
        {
          id: "roles",
          number: "03",
          label: "역할별 화면 구현",
          content: (
            <>
              <CaseHeading
                tag={"03 / ROLE-BASED UI"}
                title={"역할에 따라 달라지는 화면과 동작"}
                description={
                  "수강생과 강사가 함께 쓰는 기능에는 공통 스타일을 적용하고 각 화면에서 필요한 동작을 배치했습니다.\n메인페이지의 경우 운영자가 콘텐츠 유형을 선택할 수 있도록 구성했습니다."
                }
              />
              <CaseSplit>
                <DescriptionCard
                  title={"수강생과 강사의 토론 화면"}
                  variant={"steps"}
                >
                  <Step
                    number={"01"}
                    title={"공통으로 적용한 스타일"}
                    description={
                      "본문·투표 현황·댓글에 같은\n기본 스타일을 적용"
                    }
                  />
                  <Step
                    number={"02"}
                    title={"역할에 맞춰 배치한 동작"}
                    description={
                      "수강생 · 의견 선택과 투표\n강사 · 댓글 관리와 토론 채점 및 수정"
                    }
                  />
                </DescriptionCard>
                <CaseGallery tone="neutral">
                  <CaseImage
                    src={"/assets/pages/classcloud/role-instructor.png"}
                    width={367}
                    height={224}
                    title={"강사 모듈·토론조회"}
                    alt={"강사 토론 조회와 채점 화면"}
                  />
                  <CaseImage
                    src={"/assets/pages/classcloud/role-learner.png"}
                    width={367}
                    height={224}
                    title={"수강생 강의실·토론조회"}
                    alt={"수강생 토론 조회와 투표 화면"}
                  />
                </CaseGallery>
              </CaseSplit>
              <CaseSplit>
                <DescriptionCard
                  title={"운영자가 구성하는 홈 화면"}
                  variant={"slot"}
                >
                  <CaseImage
                    src={"/assets/pages/classcloud/role-admin.png"}
                    width={290}
                    height={142}
                    title={"어드민·홈 화면 설정"}
                    alt={"관리자 화면의 홈 콘텐츠 배치 설정"}
                  />
                </DescriptionCard>
                <CaseImage
                  src={"/assets/pages/classcloud/role-home.png"}
                  width={742}
                  height={216}
                  caption={
                    "slidesView는 슬라이드 열 수, basic-type과 img-type은 UI 형태 구분"
                  }
                  alt={"홈 콘텐츠 유형과 슬라이드 열별 화면 예시"}
                />
              </CaseSplit>
            </>
          ),
        },
        {
          id: "ux",
          number: "04",
          label: "이용 흐름 개선",
          content: (
            <>
              <CaseHeading
                tag={"04 / UX IMPROVEMENTS"}
                title={"취소·환불·교환 신청을 주문 상세로 통합"}
                description={
                  "퍼블리싱 전에 주문·배송 화면의 신청 흐름을 확인하는 과정에서 같은 주문도 어떤 화면에서 신청을 시작하는지에 따라 처리 방향이 달라지는 점을 발견했습니다.\n목록에서는 상품별로 취소·환불·교환을 신청할 수 있었고, 상세에서는 주문 전체 취소만 가능했습니다.\n일부 상품만 취소하고도 전체 주문이 처리됐다고 생각하면, 남은 강의의 환불 기한을 놓칠 수 있다고 봤습니다."
                }
              />
              <CaseGroup title={"같은 주문, 두 가지 취소 경로"} change="before">
                <CaseGallery columns={2} tone={"before"}>
                  <div className={styles.orderPath}>
                    <CaseImage
                      src={"/assets/pages/classcloud/order-before-01.png"}
                      width={1082}
                      height={520}
                      captionBelow
                      title={"주문·배송 목록에서 상품별로 신청"}
                      caption={"상품마다 있는 취소 신청 버튼"}
                      alt={"주문 목록의 상품별 취소 버튼"}
                    />
                    <CaseImage
                      src={"/assets/pages/classcloud/order-before-02.png"}
                      width={1082}
                      height={520}
                      captionBelow
                      caption={"신청 범위 · 선택한 강의 1건"}
                      alt={"한 강의의 취소 신청 화면"}
                    />
                  </div>
                  <div className={styles.orderPath}>
                    <CaseImage
                      src={"/assets/pages/classcloud/order-before-03.png"}
                      width={1082}
                      height={520}
                      captionBelow
                      title={"주문·배송 상세에서 주문 전체 취소"}
                      caption={"상세 하단 결제 취소 버튼"}
                      alt={"주문 상세의 결제 취소 버튼"}
                    />
                    <CaseImage
                      src={"/assets/pages/classcloud/order-before-04.png"}
                      width={1082}
                      height={520}
                      captionBelow
                      caption={"신청 범위 · 주문 전체"}
                      alt={"주문 전체의 취소 신청 화면"}
                    />
                  </div>
                </CaseGallery>
              </CaseGroup>
              <CaseGroup
                title={"디자이너와 흐름 확인 후 기획자와 처리 조건 조율"}
              >
                <CaseGallery columns={4} flow>
                  <Step
                    title={"UX 디자이너와 확인"}
                    description={
                      "주문 맥락을 함께 확인하고, 신청 흐름을 바꿀 때 UI에서 달라질 부분을 논의"
                    }
                    point={true}
                    display={"block"}
                  />
                  <Step
                    title={"기획자에게 최초 제안"}
                    description={
                      "취소·환불·교환 신청을 주문 상세에서 시작하도록 제안"
                    }
                    point={true}
                    display={"block"}
                  />
                  <Step
                    title={"추가로 확인한 조건"}
                    description={
                      "일부 처리가 가능한 경우와 전체 처리만 가능한 상품 조건을 확인"
                    }
                    point={true}
                    display={"block"}
                  />
                  <Step
                    title={"최종 제안"}
                    description={
                      "신청은 주문 상세에서 시작하고 부분처리 가능 상품은 모달에서 체크박스 노출하고 신청할 수 없는 항목은 사유 표시"
                    }
                    point={true}
                    display={"block"}
                  />
                </CaseGallery>
              </CaseGroup>
              <CaseGroup
                title={"주문 상세에서 처리 유형 선택 후 상품 선택"}
                change="after"
              >
                <CaseGallery columns={3} tone={"after"}>
                  <CaseImage
                    src={"/assets/pages/classcloud/order-after-01.png"}
                    width={705}
                    height={520}
                    captionBelow
                    title={"01·주문 배송 목록"}
                    caption={"주문 배송 목록 보기에서 주문 상세로 진입"}
                    alt={"주문 배송 목록의 주문 상세 링크"}
                  />
                  <CaseImage
                    src={"/assets/pages/classcloud/order-after-02.png"}
                    width={705}
                    height={520}
                    captionBelow
                    title={"02·주문 배송 상세"}
                    caption={"같은 위치에서 취소·환불·교환 시작"}
                    alt={"주문 상세의 취소·환불·교환 동작"}
                  />
                  <CaseImage
                    src={"/assets/pages/classcloud/order-after-03.png"}
                    width={705}
                    height={520}
                    captionBelow
                    title={"03·취소 신청 모달"}
                    caption={"신청할 상품 선택"}
                    alt={"신청할 상품을 선택하는 모달"}
                  />
                </CaseGallery>
                <Caption title={"상품별 신청 조건"}>
                  {
                    "전체 처리만 가능한 경우에는 개별 선택을 노출하지 않고, 신청할 수 없는 상품에는 사유를 표시했습니다."
                  }
                </Caption>
              </CaseGroup>
            </>
          ),
        },
        {
          id: "survey",
          content: (
            <>
              <CaseHeading
                title={"강의실 하단에서 확인하는 설문 안내"}
                description={
                  "기존 강의실 메뉴의 미니 배너는 미참여 설문이 있다는 문구만 보여줬습니다.\n개별 강의와 플랫폼에 대한 만족도 조사까지 설문 범위가 다양하여, 클릭 전에 어떤 설문인지 구분하기 어려웠습니다."
                }
              />
              <CaseComparison
                beforeTitle="강의실 메뉴에서 설문 참여"
                afterTitle="강의실 하단에서 설문명 확인 후 참여"
                before={
                  <CaseGallery columns={1} tone="before">
                    <CaseImage
                      src={"/assets/pages/classcloud/survey-before.png"}
                      width={1002}
                      height={520}
                      caption={
                        "메뉴에 설문 안내가 함께 있고, 배너를 눌러야 어떤 설문인지 확인 가능"
                      }
                      alt={"강의실 메뉴에 포함된 설문 배너"}
                    />
                  </CaseGallery>
                }
                after={
                  <CaseGallery columns={1} tone="after">
                    <CaseImage
                      src={"/assets/pages/classcloud/survey-after.png"}
                      width={1002}
                      height={520}
                      caption={
                        "메뉴와 설문 안내를 구분하고, 하단 배너의 설문명을 보고 참여 여부를 판단"
                      }
                      alt={"설문명이 표시된 강의실 하단 배너"}
                    />
                  </CaseGallery>
                }
              />

              <Caption title={"배너 위치와 설문명 표시 제안"}>
                {
                  "디자이너와 배너 위치를 조율하고, 클릭 전에 설문명을 확인할 수 있도록 제목 표시를 제안해 화면에 반영했습니다.\n미참여 설문이 여러 개면 기획자와 정한 정책에 따라 한 건씩 표시하고, 참여를 마치면 다음 설문을 안내하도록 구성했습니다."
                }
              </Caption>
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
                title={"역할별 화면 구현과 이용 흐름 개선"}
              />
              <div className={styles.resultList}>
                <CaseGroup
                  title={"수강생·강사·기업 담당자 화면 구축"}
                  description={
                    "수강생 화면은 모바일까지 대응하고, 강사의 채점과 기업의 수강 현황 조회 등 역할별로 필요한 동작을 구현했습니다."
                  }
                />
                <CaseGroup
                  title={"Type B 기반으로 ClassCloud 공통 UI 구축"}
                  description={
                    "Type B의 스타일과 공통 컴포넌트를 가져와 ClassCloud 시안에 맞게 조정하고, 서비스에 필요한 UI와 동작을 추가했습니다."
                  }
                />
                <CaseGroup
                  title={"운영자가 조합하는 홈 화면"}
                  description={
                    "홈 콘텐츠 7가지 유형을 구현하고, 기본형 3열·4열은 같은 강의 카드 구조를 재사용할 수 있도록 정리했습니다."
                  }
                />
                <CaseGroup title={"주문 신청·설문 참여 흐름 제안 및 구현"}>
                  <dl className={styles.resultDetails}>
                    <div>
                      <dt className="type-subheading-s">주문 신청</dt>
                      <dd className="type-body-m">
                        취소·환불·교환 신청을 주문 상세로 모으고, 모달에서
                        신청할 상품을 고르도록 구성했습니다.
                      </dd>
                    </div>
                    <div>
                      <dt className="type-subheading-s">설문 참여</dt>
                      <dd className="type-body-m">
                        설문 안내를 강의실 하단 배너로 모으고, 참여하기 전에
                        어떤 설문인지 알 수 있도록 설문명을 표시했습니다.
                      </dd>
                    </div>
                  </dl>
                </CaseGroup>
                <CaseGroup
                  title={"개발 전달과 검수"}
                  description={
                    "화면 ID와 HTML 파일을 연결해 개발팀에 전달했습니다. 테스트 서버에서 데이터가 연결된 화면을 확인하고, 마크업과 반응형 배치를 수정했습니다."
                  }
                />
              </div>
            </>
          ),
        },
        {
          id: "closing",
          content: (
            <Closing>
              {
                "화면을 구현하기 전에, 사용자가 어디에서 들어와 무엇을 보고 다음 행동을 결정하는지 살피게 됐습니다."
              }
            </Closing>
          ),
        },
      ]}
    />
  );
}
