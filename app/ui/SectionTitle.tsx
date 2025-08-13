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
      <div className="flex flex-col gap-2 w-full items-center md:items-start">
        {Icon}
        <h2 className={`${titleStyle} ${titleBG} text-center md:text-left`}>
          <span className="text-black">{title}</span>
          <br />
          {subtitle}
        </h2>
      </div>
      <p className="text-neutral-700 mt-5 text-center md:text-left">
        {description}
      </p>
    </header>
  );
}
