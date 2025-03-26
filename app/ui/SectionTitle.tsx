import { titleBG, titleStyle } from "@/constants/styles";

export default function SectionTitle({
  title,
  subtitle,
  description,
  Icon,
}: {
  title: string;
  subtitle: string;
  description: string;
  Icon: React.ReactNode;
}) {
  return (
    <header>
      <div className="flex flex-col gap-2 w-full">
        {Icon}
        <h3 className={`${titleStyle} ${titleBG}`}>
          <span className="text-black">{title}</span>
          <br />
          {subtitle}
        </h3>
      </div>
      <p className="text-neutral-700 mt-5">{description}</p>
    </header>
  );
}
