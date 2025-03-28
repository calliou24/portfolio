"use client";

// hooks
import { FormEvent, useForm, ValidationError } from "@formspree/react";

// components
import { Label } from "@/components/ui/label";
import SectionTitle from "../ui/SectionTitle";
import { Button } from "@/components/ui/button";

//icon1
import { Check, Mail } from "lucide-react";

import { Languages } from "@/constants/languages";
import { useLanguageStore } from "@/store/useLanguage";
import Image from "next/image";

const dictionary = {
  [Languages.EN]: {
    title: "Let's",
    subtitle: "Work Together!",
    description:
      "I'm here to help you with any questions or inquiries you may have.",
    nameQuestion: "What's your name?",
    emailQuestion: "What's your email?",
    messageQuestion: "Leave your message",
    submitButton: "Submit",
    clearButton: "Clear",
  },
  [Languages.ES]: {
    title: "Vamos",
    subtitle: "Trabajemos juntos!",
    description:
      "Estoy aquí para ayudarte con cualquier pregunta o inquietud que tengas.",
    nameQuestion: "¿Cuál es tu nombre?",
    emailQuestion: "¿Cuál es tu correo?",
    messageQuestion: "Déjame tu mensaje",
    submitButton: "Enviar",
    clearButton: "Limpiar",
  },
};

const InputField = ({
  index,
  label,
  placeholder,
  name,
  type,
  textColor,
}: {
  index: number;
  label: string;
  placeholder: string;
  name: string;
  type: string;
  textColor: string;
}) => {
  return (
    <div className="flex  gap-2">
      <span className={`${textColor} font-semibold`}>0{index}</span>
      <div className="grid gap-4 w-full">
        <Label className=" text-xl " htmlFor={name}>
          {label}
        </Label>
        <input
          placeholder={placeholder}
          id={name}
          type={type}
          name={name}
          className="border-0 shadow-none outline-0 ring-0 focus:ring-0 border-b-2 py-5 text-lg w-full"
        />
      </div>
    </div>
  );
};

export default function ContactFormSection() {
  const [state, handleSubmit, reset] = useForm(
    process.env.NEXT_PUBLIC_FORMSPREE_ID ?? ""
  );

  const handleSubmitForm = async (e: FormEvent) => {
    e.preventDefault();
    if (state.submitting || state.succeeded) return;
    await handleSubmit(e);
  };

  const { language } = useLanguageStore();
  return (
    <div id="contact">
      <SectionTitle
        title={dictionary[language].title}
        subtitle={dictionary[language].subtitle}
        description={dictionary[language].description}
        Icon={<Mail className="size-20 text-neutral-200" />}
      />
      <div className="grid gap-20 mt-10">
        <form
          onSubmit={(e) => handleSubmitForm(e)}
          className="flex flex-col gap-5"
        >
          <InputField
            textColor="text-emerald-500"
            index={1}
            label={dictionary[language].nameQuestion}
            placeholder="John Doe"
            name="name"
            type="text"
          />
          <ValidationError prefix="Email" field="email" errors={state.errors} />
          <InputField
            textColor="text-blue-500"
            index={2}
            label={dictionary[language].emailQuestion}
            placeholder="mail@example.com"
            name="email"
            type="email"
          />
          <InputField
            textColor="text-purple-500"
            index={3}
            label={dictionary[language].messageQuestion}
            placeholder="..."
            name="message"
            type="text"
          />
          <ValidationError
            prefix="Message"
            field="message"
            errors={state.errors}
          />
          <footer className="flex items-center justify-center md:justify-end gap-5">
            <Button
              variant="outline"
              type="reset"
              className=" w-40 rounded-full"
              onClick={reset}
            >
              {dictionary[language].clearButton}
            </Button>
            <Button
              type="submit"
              className={`bg-gradient-to-r from-blue-500 to-blue-700 text-white font-semibold w-40 rounded-full ${
                state.succeeded ? "bg-green-500" : ""
              }`}
              disabled={state.submitting}
            >
              {state.submitting ? (
                "..."
              ) : state.succeeded ? (
                <>
                  <Check className="size-4" />{" "}
                  {dictionary[language].submitButton}
                </>
              ) : (
                <>
                  <Mail className="size-4" />{" "}
                  {dictionary[language].submitButton}
                </>
              )}
            </Button>
          </footer>
        </form>
        <div className="flex flex-col items-center gap-5">
          {/* <p className="text-xl">Socials</p> */}
          <ul className="flex items-center justify-center gap-5">
            <li>
              <a
                href="https://github.com/calliou24"
                target="_blank"
                rel="noreferrer nofollow noopener"
              >
                <Image
                  width={40}
                  height={40}
                  className="w-10"
                  src="/socials/github.webp"
                  alt="github"
                />
              </a>
            </li>
            <li>
              <a
                href="https://www.linkedin.com/in/angel-alexis-ortega-reyes-2156b6225/"
                target="_blank"
                rel="noreferrer nofollow noopener"
              >
                <Image
                  width={40}
                  height={40}
                  className="w-10"
                  src="/socials/linkedin.webp"
                  alt="linkedin"
                />
              </a>
            </li>
          </ul>
          <p className="flex items-center gap-2 text-neutral-700">
            oretagalexis@gmail.com - +52 5616371209
          </p>
        </div>
      </div>
    </div>
  );
}
