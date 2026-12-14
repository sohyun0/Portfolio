import { ProjectInformation } from "../ProjectInformation";
import styles from "./style.module.css";

import type { ReactNode } from "react";
type ProjectInformationSectionProps = {
  items: { label: string; value: ReactNode }[];
  align?: "columns" | "row";
  inset?: boolean;
};
export function ProjectInformationSection({
  items,
  align = "columns",
  inset = false,
}: ProjectInformationSectionProps) {
  return (
    <dl
      className={`${styles.section} ${styles[align]} ${inset ? styles.inset : ""}`}
    >
      {items.map((item) => (
        <ProjectInformation
          key={item.label}
          label={item.label}
          display={align === "columns" ? "block" : "inline"}
        >
          {item.value}
        </ProjectInformation>
      ))}
    </dl>
  );
}
