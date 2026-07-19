import type { SectionHeaderProps } from "./SectionHeader.types";

const SectionHeader = ({
  eyebrow,
  title,
  description,
}: SectionHeaderProps) => {
  return (
    <header>
      {eyebrow && <p>{eyebrow}</p>}

      <h2>{title}</h2>

      {description && <p>{description}</p>}
    </header>
  );
};

export default SectionHeader;