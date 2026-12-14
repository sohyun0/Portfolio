import styles from "./style.module.css";
type ContributionListProps = {
  label: string;
  description: string;
  count?: string;
  sublabel?: string;
  variant?:
    | "default"
    | "point"
    | "point-block"
    | "stacked"
    | "role"
    | "example"
    | "metric";
};
export function ContributionList({
  label,
  description,
  count,
  sublabel,
  variant = "default",
}: ContributionListProps) {
  if (variant === "metric") {
    return (
      <div className={styles.metric}>
        <div className={styles.stacked}>
          <strong className="type-subheading-s">{label}</strong>
          <span className={`${styles.description} type-body-m`}>
            {description}
          </span>
        </div>
        <span className={`${styles.count} type-heading-s`}>{count}</span>
      </div>
    );
  }
  if (variant === "stacked" || variant === "role" || variant === "example") {
    return (
      <div className={`${styles.stacked} ${styles[variant]}`}>
        <strong
          className={variant === "role" ? "type-body-s" : "type-subheading-s"}
        >
          {label}
        </strong>
        <span
          className={`${styles.description} ${variant === "example" ? "type-body-s" : "type-body-m"}`}
        >
          {description}
        </span>
      </div>
    );
  }
  return (
    <div className={`${styles.item} ${styles[variant]}`}>
      <strong className="type-subheading-s">{label}</strong>
      {variant === "point-block" ? (
        <div className={styles.detail}>
          {sublabel && (
            <strong className="type-subheading-s">{sublabel}</strong>
          )}
          <span className={`${styles.description} type-body-m`}>
            {description}
          </span>
        </div>
      ) : (
        <span className={`${styles.description} type-body-m`}>
          {description}
        </span>
      )}
      {count && (
        <span className={`${styles.count} type-subheading-m`}>{count}</span>
      )}
    </div>
  );
}
