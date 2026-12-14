import styles from "./style.module.css";

import type { ReactNode } from "react";
type ProjectTableProps = {
  caption: string;
  headers?: string[];
  rows: {
    id: string;
    label: string;
    cells: ReactNode[];
    line?: "top" | "bottom" | "none";
  }[];
  line?: boolean;
  accentLabels?: boolean;
  size?: "sm" | "md";
};
export function ProjectTable({
  caption,
  headers,
  rows,
  line = true,
  accentLabels = false,
  size = "md",
}: ProjectTableProps) {
  return (
    <div className={styles.wrap}>
      <table
        className={`${styles.table} ${styles[size]} ${line ? styles.line : ""} ${accentLabels ? styles.accentLabels : ""}`}
      >
        <caption className={styles.srOnly}>{caption}</caption>
        <colgroup>
          <col className={styles.labelColumn} />
        </colgroup>
        {headers && (
          <thead>
            <tr>
              {headers.map((header, index) => (
                <th
                  key={`${index}-${header}`}
                  scope="col"
                  className={size === "sm" ? "type-caption-s" : "type-body-m"}
                >
                  {header}
                </th>
              ))}
            </tr>
          </thead>
        )}
        <tbody>
          {rows.map((row) => (
            <tr
              key={row.id}
              className={row.line ? styles[`row-${row.line}`] : undefined}
            >
              <th
                scope="row"
                className={
                  size === "sm" ? "type-caption-s" : "type-subheading-s"
                }
              >
                {row.label}
              </th>
              {row.cells.map((cell, cellIndex) => (
                <td
                  key={cellIndex}
                  className={size === "sm" ? "type-caption-s" : "type-body-m"}
                >
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
