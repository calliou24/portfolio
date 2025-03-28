"use client";
import { Button } from "@/components/ui/button";
import { Languages } from "@/constants/languages";
import { useLanguageStore } from "@/store/useLanguage";
import Image from "next/image";

export default function LanguageSelector() {
  const { language, handleChangeLanguage } = useLanguageStore();

  const handleLanguageChange = () => {
    if (language === Languages.EN) {
      handleChangeLanguage(Languages.ES);
    } else {
      handleChangeLanguage(Languages.EN);
    }
  };
  return (
    <div className="fixed top-5 right-5 z-1000">
      <Button
        onClick={handleLanguageChange}
        variant={"outline"}
        className="py-0 px-2 m-0 bg-white"
      >
        <span className="uppercase">{language}</span>
        {language === Languages.EN ? (
          <Image
            src="/languages/english.webp"
            width={32}
            height={32}
            alt="English"
          />
        ) : (
          <Image
            src="/languages/spanish.webp"
            width={32}
            height={32}
            alt="Spanish"
          />
        )}
      </Button>
    </div>
  );
}
