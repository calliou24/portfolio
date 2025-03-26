import { titleBG, titleStyle } from "@/constants/styles";

export default function SectionTitle({
  title,
  subtitle,
  Icon,
}: {
  title: string;
  subtitle: string;
  Icon: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-2 w-full">
      {Icon}
      <h3 className={`${titleStyle} ${titleBG}`}>
        <span className="text-black">{title}</span>
        <br />
        {subtitle}
      </h3>
    </div>
  );
}
