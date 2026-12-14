import Image from "next/image";

import {
  CaseGallery,
  CaseGroup,
  CaseHeading,
  CaseImage,
  CaseSplit,
  CaseStudyPage,
} from "../CaseStudyPage";
import caseStyles from "../CaseStudyPage/style.module.css";
import { Caption } from "../components/Caption";
import { Closing } from "../components/Closing";
import { DescriptionCard } from "../components/DescriptionCard";
import { ProjectTable } from "../components/ProjectTable";
import { Step } from "../components/Step";
import styles from "./style.module.css";

const asset = "/assets/pages/design-system/";

export function DesignSystemPage() {
  const sections = [
    {
      id: "background",
      number: "01",
      label: "배경과 역할",
      content: (
        <>
          <CaseHeading
            tag="01 / BACKGROUND"
            title="반복되는 관리자 화면, 한정된 퍼블리셔"
            description="퍼블리셔 2명이 여러 신규 구축과 유지보수를 함께 맡아 진행하는 일이 잦아 프로젝트 일정에 따라 관리자 화면을 만드는 방식이 달랐습니다."
          />
          <CaseGallery>
            <DescriptionCard
              eyebrow="일정을 확보한 프로젝트"
              title="퍼블리셔가 직접 화면 구현"
            >
              <p>기획서 → 시안 → 마크업·스타일 구현 → 관리자 화면</p>
              <p>
                색상·타이포그래피·기본 컴포넌트·레이아웃을 프로젝트마다 새로
                구현
              </p>
            </DescriptionCard>
            <DescriptionCard
              eyebrow="일정이 촉박한 프로젝트"
              title="개발자가 템플릿으로 화면 구성"
            >
              <p>기획서 → Bootstrap 템플릿 조합 → 관리자 화면</p>
              <p>고객사별 스타일 및 구조 재수정</p>
            </DescriptionCard>
          </CaseGallery>
          <ProjectTable
            caption="프로젝트 참여자와 담당 범위"
            headers={["구분", "담당범위"]}
            rows={[
              {
                id: "lead",
                label: "팀장",
                cells: ["사내 공통 관리자 UI 시스템 구축 방향 제안"],
              },
              {
                id: "design",
                label: "디자이너 2명",
                cells: [
                  "관리자 화면용 컴포넌트 아이디에이션 및 밀도와 스타일이 다른 Type A·B 시안 제작",
                ],
              },
              {
                id: "publisher",
                label: "웹 퍼블리셔 / 본인",
                cells: [
                  "두 타입의 전체 구조 설계, HTML·SCSS·JavaScript 단독 구현",
                ],
              },
            ]}
          />
        </>
      ),
    },
    {
      id: "process",
      number: "02",
      label: "설계와 재사용",
      content: (
        <>
          <CaseHeading
            tag="02 / PROCESS"
            title="같은 시스템, 두 가지 사용 방식"
            description={
              "개발자용 UI를 구현하면서, 퍼블리셔도 새 프로젝트에서 코드와 스타일을 가져다 쓸 수 있겠다고 생각했습니다.\n사용자의 활용 방식을 나눠 설계하고 필요한 UI를 찾아 적용할 수 있도록 사용 가이드도 만들었습니다."
            }
          />
          <CaseSplit>
            <DescriptionCard title="개발자" variant="steps">
              <Step
                number="01"
                title="테마 선택 후 예제와 상태 확인"
                description="렌더링 예시, 클래스, 옵션 확인"
              />
              <Step
                number="02"
                title="필요한 마크업 복사"
                description="가이드 페이지 코드 복사"
              />
              <Step
                number="03"
                title="관리자 화면 조립"
                description="Component, Module을 활용하여 조립"
              />
            </DescriptionCard>
            <CaseGallery tone="neutral">
              {["guide-developer-01.png", "guide-developer-02.png"].map(
                (file, i) => (
                  <Image
                    key={file}
                    src={`${asset}${file}`}
                    alt={`개발자 가이드 예시 ${i + 1}`}
                    width={367}
                    height={320}
                    className={caseStyles.image}
                  />
                ),
              )}
            </CaseGallery>
          </CaseSplit>
          <CaseSplit>
            <DescriptionCard title="퍼블리셔" variant="steps">
              <Step
                number="01"
                title="필요한 기반 선택"
                description="시안과 기능에 맞는 공통 요소 가져오기"
              />
              <Step
                number="02"
                title="스타일과 값 조정"
                description="색상, font, 크기, 상태 스타일 조정"
              />
              <Step
                number="03"
                title="서비스 UI 구현"
                description="기본 UI를 활용하여 서비스 고유 컴포넌트 생성"
              />
            </DescriptionCard>
            <CaseGallery tone="neutral">
              {["guide-publisher-01.png", "guide-publisher-02.png"].map(
                (file, i) => (
                  <Image
                    key={file}
                    src={`${asset}${file}`}
                    alt={`퍼블리셔 가이드 예시 ${i + 1}`}
                    width={367}
                    height={320}
                    className={caseStyles.image}
                  />
                ),
              )}
            </CaseGallery>
          </CaseSplit>
          <div className={styles.subsection}>
            <h3 className="type-heading-xs">가이드 구성</h3>
            <ProjectTable
              caption="디자인 시스템 사용 가이드 구성"
              headers={["구분", "주요 항목", "목적"]}
              rows={[
                {
                  id: "foundation",
                  label: "Foundation",
                  cells: [
                    "색상 · 타이포그래피 · 아이콘 · 그리드 · 간격",
                    "기본 스타일과 배치 기준을 재사용",
                  ],
                },
                {
                  id: "component",
                  label: "Component",
                  cells: [
                    "버튼 · 입력 필드 · 드롭다운 · 체크박스",
                    "상태와 클래스 예시를 확인해 개별 UI를 적용",
                  ],
                },
                {
                  id: "module",
                  label: "Module",
                  cells: [
                    "상세 검색 영역 · 테이블 도구 · 입력 폼 조합",
                    "여러 컴포넌트를 조합해 반복되는 화면 영역을 구성",
                  ],
                },
                {
                  id: "template",
                  label: "Template",
                  cells: [
                    "목록 · 상세 · 입력 폼 화면 예제",
                    "HTML을 활용해 유사한 화면의 기본 구조를 빠르게 구성",
                  ],
                },
              ]}
            />
          </div>
        </>
      ),
    },
    {
      id: "themes",
      content: (
        <>
          <CaseHeading
            title="한 가지 테마로 합치지 않은 이유"
            description={
              "크기·간격·형태·클래스 구조가 달라 Type A·B를 독립된 체계로 제공했습니다.\n고객사 시안과 가까운 한 타입을 선택하고, 폴더와 CSS·JS도 구분해 연결하도록 안내했습니다."
            }
          />
          <div className={styles.themeGrid}>
            {[
              {
                label: "Type A",
                files: ["theme-01.png", "theme-03.png"],
                shape: "각진 형태 · 작은 컴포넌트 · 좁은 간격",
                colors:
                  "Primary·Gray Scale과 Success·Warning·Danger의 단계별 컬러",
              },
              {
                label: "Type B",
                files: ["theme-02.png", "theme-04.png"],
                shape: "둥근 형태 · 큰 컴포넌트 · 넓은 간격",
                colors: "Primary·Secondary와 검색 등 용도별 버튼 컬러",
              },
            ].map(({ label, files, shape, colors }) => (
              <figure className={styles.theme} key={label}>
                <figcaption className="type-subheading-m">{label}</figcaption>
                <div className={styles.themeImages}>
                  {files.map((file, i) => (
                    <Image
                      key={file}
                      src={asset + file}
                      alt={label + (i === 0 ? " 예시 화면" : " 컬러 가이드")}
                      width={549}
                      height={266}
                      className={caseStyles.image}
                    />
                  ))}
                </div>
                <p className="type-body-m">
                  {shape}
                  <br />
                  {colors}
                </p>
              </figure>
            ))}
          </div>
          <Caption title="공통 UI 재사용과 프로젝트별 구현">
            {
              "새 프로젝트에 적용할 때 시안의 형태와 스타일을 기준으로 Type A와 B 중 더 가까운 쪽을 선택했습니다.\n선택한 타입의 공통 스타일과 컴포넌트를 시안에 맞게 조정하고, 서비스에 필요한 UI는 별도로 구현했습니다.\n일정이 짧을 때는 기존 컴포넌트를 어디까지 활용할 수 있을지 디자이너와 조율했습니다."
            }
          </Caption>
        </>
      ),
    },
    {
      id: "refinement",
      number: "03",
      label: "구조 재설계",
      content: (
        <>
          <CaseHeading
            tag="03 / REFINEMENT"
            title="기능 이름으로 찾는 SCSS 구조"
            description={
              "초기 구현 시 컴포넌트는 Atomic Design의 계층에 따라 분류했습니다.\n컴포넌트가 늘면서 Button Group이나 Pagination처럼 분류가 모호한 경우가 생겼고 수정할 파일을 찾을 때도 어느 계층에 속하는지부터 판단해야 했습니다.\n\n그래서 SCSS 폴더를 코드의 역할별로 나누고, 컴포넌트 파일은 기능 이름으로 찾도록 정리했습니다."
            }
          />
          <div className={styles.comparison}>
            <figure className={styles.before}>
              <figcaption className="type-subheading-l">
                <span>변경 전</span> 계층 중심
              </figcaption>
              <div>
                <h3 className="type-subheading-m">
                  어느 단계인지부터 판단하던 구조
                </h3>
                <p>
                  작은 단위의 UI인지, 조합된 UI인지 분류한 뒤 파일의 위치를 탐색
                </p>
                <Image
                  src={asset + "structure-before.png"}
                  width={485}
                  height={132}
                  alt="Atoms, Molecules, Organisms 계층으로 구분한 구조"
                  className={caseStyles.image}
                />
                <p>계층 판단 → 폴더 탐색 → 파일 수정 반복</p>
              </div>
            </figure>
            <span className={styles.arrow} aria-hidden="true">
              →
            </span>
            <figure className={styles.after}>
              <figcaption className="type-subheading-l">
                <span>변경 후</span> 역할과 기능
              </figcaption>
              <div>
                <h3 className="type-subheading-m">
                  컴포넌트 이름으로 바로 찾기
                </h3>
                <p>
                  컴포넌트의 크기와 조합 단계 대신 역할로 구분하여 기능별 파일로
                  범위를 명확하게 정리
                </p>
                <Image
                  src={asset + "structure-after.png"}
                  width={485}
                  height={110}
                  alt="components 폴더의 button.scss, input.scss, pagination.scss"
                  className={caseStyles.image}
                />
                <p>기능 이름 → 해당 컴포넌트 파일</p>
              </div>
            </figure>
          </div>
        </>
      ),
    },
    {
      id: "result",
      number: "04",
      label: "성과와 활용",
      content: (
        <>
          <CaseHeading
            tag="04 / RESULT"
            title="실제 프로젝트에 적용한 디자인 시스템"
            description="연구소 내 3개 개발 부서에 디자인 시스템 가이드와 파일을 공유했습니다."
          />
          <div className={styles.resultGroups}>
            <CaseGroup
              title="개발자가 구성한 관리자 화면"
              description="개발자가 디자인 시스템 가이드를 활용해 관리자 기본 화면을 직접 구성"
            >
              <CaseGallery tone="neutral">
                <CaseImage
                  src={asset + "result-before.png"}
                  alt="기존 관리자 화면 사례"
                  title="기존 관리자 화면 사례"
                  width={541}
                  height={208}
                />
                <CaseImage
                  src={asset + "result-after.png"}
                  alt="디자인 시스템을 적용한 관리자 화면"
                  title="디자인 시스템을 적용한 화면"
                  width={541}
                  height={208}
                />
              </CaseGallery>
            </CaseGroup>
            <CaseGroup
              title="퍼블리셔가 프로젝트 시안에 맞춘 코드 재사용"
              description="신세계 AICC는 Type A, ClassCloud는 Type B를 기반으로 필요한 컴포넌트와 SCSS를 가져와 각 서비스의 시안에 맞게 수정"
            >
              <CaseGallery tone="neutral">
                <CaseImage
                  src={asset + "result-type-a.png"}
                  alt="신세계 AICC Type A 활용"
                  title="신세계 AICC · Type A 활용"
                  width={541}
                  height={248}
                />
                <CaseImage
                  src={asset + "result-type-b.png"}
                  alt="ClassCloud Type B 활용"
                  title="ClassCloud · Type B 활용"
                  width={541}
                  height={248}
                />
              </CaseGallery>
            </CaseGroup>
          </div>
        </>
      ),
    },
    {
      id: "code",

      content: (
        <>
          <CaseHeading
            title="프로젝트에 적용하며 변경한 코드"
            description={
              "신세계 AICC에 Type A 버튼을 적용하면서, 버튼 형태를 호출부에서 바로 알 수 있도록 타입을 믹스인 이름에 드러냈습니다.\n기본 스타일과 Hover·Active 규칙도 같은 믹스인 안에 묶어 관리했습니다."
            }
          />
          <CaseGallery>
            <figure className={styles.codeFigure}>
              <figcaption className="type-subheading-m">
                디자인 시스템 Type A <code>_button.scss</code>
              </figcaption>
              <Image
                src={`${asset}code-system.png`}
                alt="text 타입을 인자로 전달해 기본 스타일과 상태 스타일 믹스인을 각각 호출한 코드"
                width={557}
                height={226}
                className={caseStyles.image}
              />
              <p>text 타입 인자를 전달해 기본·상태 믹스인을 각각 호출</p>
            </figure>
            <figure className={styles.codeFigure}>
              <figcaption className="type-subheading-m">
                신세계 AICC <code>_button.scss</code>
              </figcaption>
              <Image
                src={`${asset}code-aicc.png`}
                alt="blue와 purple 버튼에 setTextButtonStyle 믹스인을 적용한 코드"
                width={557}
                height={226}
                className={caseStyles.image}
              />
              <p>
                setTextButtonStyle에서 버튼 형태, 기본 스타일, 상태 규칙을 한
                묶음으로 관리
              </p>
            </figure>
          </CaseGallery>
        </>
      ),
    },
    {
      id: "closing",
      content: (
        <Closing>
          공통 UI를 설계할 때는 실제로 가져다 쓰는 사람이 수정할 파일을 어떻게
          찾고, 코드를 어떻게 읽는지까지 살펴야 한다는 점을 배웠습니다.
        </Closing>
      ),
    },
  ];
  return (
    <CaseStudyPage
      slug="design-system"
      title="TCK Design System"
      description="개발자가 예제를 보고 관리자 화면을 직접 구성할 수 있도록 공통 UI와 사용 가이드를 만들었습니다."
      info={[
        { label: "기간", value: "2023.07 ~ 09" },
        { label: "프로젝트 인원", value: "디자인 2 · 퍼블리셔 1" },
        { label: "퍼블리싱 기여도", value: "100%" },
        { label: "사용 기술", value: "HTML · SCSS · JavaScript" },
      ]}
      summary={[
        {
          title: "핵심 기여",
          items: [
            {
              label: "Type A·B 구조 설계와 단독 구현",
              description: "두 디자이너의 시안을 HTML·SCSS·JavaScript로 구현",
              variant: "stacked",
            },
            {
              label: "개발자와 퍼블리셔를 위한 사용 가이드",
              description:
                "동작·상태·적용 예제를 정리해 퍼블리셔도 공통 UI를 재사용할 수 있게 안내",
              variant: "stacked",
            },
            {
              label: "기능 기준으로 SCSS 재정리",
              description:
                "수정할 파일을 컴포넌트 이름으로 바로 찾도록 구조 변경",
              variant: "stacked",
            },
          ],
        },
        {
          title: "실제 활용",
          items: [
            {
              label: "개발자",
              description: "가이드의 마크업으로 관리자 기본 화면 직접 구성",
              variant: "role",
            },
            {
              label: "퍼블리셔",
              description: "기본 UI를 재사용해 초기 구축 부담 완화",
              variant: "role",
            },
            {
              label: "인사이트포럼 · 발표용 세션 준비 기간 1주",
              description:
                "기존 공통 UI 코드를 가져와 프로젝트 시안에 맞게 적용",
              variant: "example",
            },
          ],
        },
      ]}
      banners={[
        "TCK 디자인 시스템 관리자 화면 공통 UI 가이드",
        "Type A를 활용한 신세계 AICC 관리자 화면",
        "Type B를 활용한 ClassCloud 수강생 화면",
        "Type A를 활용한 인사이트포럼 솔루션 화면",
      ]}
      sections={sections}
      nextTitle="ClassCloud"
      nextHref="/projects/classcloud"
    />
  );
}
