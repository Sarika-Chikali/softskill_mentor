"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { motion, AnimatePresence } from "framer-motion";
import { Loader2, CheckCircle2, AlertCircle, Send } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { cn } from "@/lib/utils";
import {
  contactFormSchema,
  organizationTypes,
  type ContactFormValues,
} from "@/lib/validations/contact";
import { getAttribution } from "@/lib/attribution";
import { trackEvent } from "@/lib/analytics";
import { services } from "@/data/services";

const GENERAL_INQUIRY = "General Inquiry / Not sure yet";
const programOptions = [GENERAL_INQUIRY, ...services.map((s) => s.title)];

type SubmitState = "idle" | "loading" | "success" | "error";

export function ContactForm() {
  const [state, setState] = useState<SubmitState>("idle");
  const searchParams = useSearchParams();
  const programParam = searchParams.get("program");
  const matchedProgram = programOptions.find((title) => title === programParam);

  const {
    register,
    handleSubmit,
    control,
    reset,
    formState: { errors },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      // Cast: Select needs a defined value from the first render to stay
      // controlled — "" renders the placeholder until the user picks one.
      organizationType: "" as unknown as ContactFormValues["organizationType"],
      program: matchedProgram ?? "",
      message: "",
    },
  });

  async function onSubmit(values: ContactFormValues) {
    setState("loading");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, attribution: getAttribution() }),
      });
      if (!res.ok) throw new Error("Request failed");
      setState("success");
      trackEvent("generate_lead", { organizationType: values.organizationType });
      reset();
    } catch {
      setState("error");
      trackEvent("contact_form_error");
    }
  }

  if (state === "success") {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4 }}
        className="flex flex-col items-center gap-4 rounded-2xl border border-gold/30 bg-gold/5 px-8 py-16 text-center"
        role="status"
      >
        <motion.span
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 200, damping: 14, delay: 0.1 }}
          className="flex size-16 items-center justify-center rounded-full bg-gold/15 text-gold"
        >
          <CheckCircle2 className="size-9" aria-hidden="true" />
        </motion.span>
        <h3 className="font-heading text-2xl font-bold text-foreground">Message sent!</h3>
        <p className="max-w-sm text-muted-foreground">
          Thank you for reaching out. Avina&apos;s team will get back to you within one
          business day to schedule your consultation.
        </p>
        <Button variant="outline" onClick={() => setState("idle")} className="mt-2">
          Send another message
        </Button>
      </motion.div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="space-y-1.5">
          <Label htmlFor="name">Full Name *</Label>
          <Input id="name" placeholder="Jane Doe" aria-invalid={!!errors.name} {...register("name")} />
          {errors.name && <FieldError message={errors.name.message} />}
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="email">Email *</Label>
          <Input
            id="email"
            type="email"
            placeholder="you@email.com"
            aria-invalid={!!errors.email}
            {...register("email")}
          />
          {errors.email && <FieldError message={errors.email.message} />}
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="phone">Phone</Label>
          <Input
            id="phone"
            type="tel"
            placeholder="+91 98765 43210"
            aria-invalid={!!errors.phone}
            {...register("phone")}
          />
          {errors.phone && <FieldError message={errors.phone.message} />}
        </div>
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="organizationType">Organization Type *</Label>
        <Controller
          control={control}
          name="organizationType"
          render={({ field }) => (
            <Select value={field.value} onValueChange={field.onChange}>
              <SelectTrigger id="organizationType" className="w-full" aria-invalid={!!errors.organizationType}>
                <SelectValue placeholder="Select organization type" />
              </SelectTrigger>
              <SelectContent>
                {organizationTypes.map((type) => (
                  <SelectItem key={type} value={type}>
                    {type}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          )}
        />
        {errors.organizationType && <FieldError message={errors.organizationType.message} />}
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="program">Program of Interest</Label>
        <Controller
          control={control}
          name="program"
          render={({ field }) => (
            <Select value={field.value || GENERAL_INQUIRY} onValueChange={field.onChange}>
              <SelectTrigger id="program" className="w-full">
                <SelectValue placeholder="Select a program" />
              </SelectTrigger>
              <SelectContent>
                {programOptions.map((title) => (
                  <SelectItem key={title} value={title}>
                    {title}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          )}
        />
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="message">Message *</Label>
        <Textarea
          id="message"
          rows={5}
          placeholder="Tell us about your team, timeline, and what you're hoping to achieve…"
          aria-invalid={!!errors.message}
          {...register("message")}
        />
        {errors.message && <FieldError message={errors.message.message} />}
      </div>

      <AnimatePresence>
        {state === "error" && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="flex items-center gap-2 rounded-lg border border-destructive/30 bg-destructive/10 px-4 py-3 text-sm text-destructive"
            role="alert"
          >
            <AlertCircle className="size-4 shrink-0" aria-hidden="true" />
            Something went wrong sending your message. Please try again.
          </motion.div>
        )}
      </AnimatePresence>

      <Button type="submit" size="lg" disabled={state === "loading"} className="w-full sm:w-auto">
        {state === "loading" ? (
          <>
            <Loader2 className="size-4 animate-spin" aria-hidden="true" />
            Sending…
          </>
        ) : (
          <>
            Send Message
            <Send className="size-4" aria-hidden="true" />
          </>
        )}
      </Button>
    </form>
  );
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className={cn("text-xs font-medium text-destructive")} role="alert">
      {message}
    </p>
  );
}
