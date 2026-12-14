import { ContributionList } from ".";

import type { Meta, StoryObj } from "@storybook/nextjs-vite";
const meta = {
  title: "Subpage/ContributionList",
  component: ContributionList,
  args: {
    label: "수강생·서비스 공용",
    description: "강의 탐색·구매, 내 강의실, 마이페이지와 공용 화면 · 반응형",
    count: "71개",
  },
} satisfies Meta<typeof ContributionList>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {};
export const Point: Story = { args: { variant: "point" } };
export const PointBlock: Story = {
  args: { variant: "point-block", sublabel: "주요 화면", count: undefined },
};
export const Stacked: Story = {
  args: { variant: "stacked", count: undefined },
};
export const Role: Story = {
  args: { variant: "role", label: "개발자", count: undefined },
};
export const Example: Story = {
  args: {
    variant: "example",
    label: "인사이트포럼 · 발표용 세션 준비 기간 1주",
    count: undefined,
  },
};
export const Metric: Story = { args: { variant: "metric" } };
