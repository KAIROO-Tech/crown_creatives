type SectionHeadingProps = {
  subtitle: string;
  title: string;
  as?: "h1" | "h2";
  align?: "left" | "center";
  light?: boolean;
};

export function SectionHeading({
  subtitle,
  title,
  as: Tag = "h2",
  align = "left",
  light = false,
}: SectionHeadingProps) {
  const alignment =
    align === "center" ? "text-center" : "border-l-[5px] border-accent pl-5";

  return (
    <div className={alignment}>
      <p className="text-lg leading-7 tracking-wide text-accent sm:text-[22px]">
        {subtitle}
      </p>
      <Tag
        className={`text-[28px] leading-9 font-bold sm:text-4xl sm:leading-[46px] ${light ? "text-white" : "text-brand"}`}
      >
        {title}
      </Tag>
    </div>
  );
}
