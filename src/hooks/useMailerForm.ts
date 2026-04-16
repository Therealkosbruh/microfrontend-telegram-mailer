import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { mailerFormShema } from "@/schemas/mailerSchema";
import type { MailerFromValues } from "@/schemas/mailerSchema";

export function useMailerForm() {
  return useForm<MailerFromValues>({
    resolver: zodResolver(mailerFormShema),
    mode: "onTouched",
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      subject: "",
      message: "",
    },
  });
}
