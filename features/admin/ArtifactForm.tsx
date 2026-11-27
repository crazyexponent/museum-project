"use client";

import { useActionState, useState } from "react";
import Link from "next/link";
import Button from "@/components/ui/Button";
import { createArtifactAction, updateArtifactAction } from "@/features/admin/actions";
import FormField, { inputClass } from "@/features/admin/FormField";
import { validateArtifactValues } from "@/features/admin/form";
import type { ArtifactFormValues } from "@/features/admin/form";
import { GALLERY_LIST } from "@/lib/galleries";
import { ROUTES } from "@/lib/navigation";
import { cn } from "@/lib/utils";
import { idleState } from "@/types/action";
import { CATEGORIES } from "@/types/artifact";

interface ArtifactFormProps {
  mode: "create" | "edit";
  initialValues: ArtifactFormValues;
  relatedOptions: { id: string; name: string }[];
}

export default function ArtifactForm({
  mode,
  initialValues,
  relatedOptions,
}: ArtifactFormProps) {
  const [state, formAction, pending] = useActionState(
    mode === "create" ? createArtifactAction : updateArtifactAction,
    idleState,
  );
  const [values, setValues] = useState(initialValues);
  const [clientErrors, setClientErrors] = useState<Record<string, string[]> | null>(null);

  const errorFor = (field: string) => (clientErrors ?? state.fieldErrors)?.[field]?.[0];

  const bind = (field: keyof ArtifactFormValues) => ({
    id: field,
    name: field,
    "aria-invalid": Boolean(errorFor(field)),
    "aria-describedby": errorFor(field) ? `${field}-error` : undefined,
  });

  const setText = (field: keyof ArtifactFormValues, value: string) =>
    setValues((current) => ({ ...current, [field]: value }));

  const toggleRelated = (id: string) =>
    setValues((current) => ({
      ...current,
      relatedIds: current.relatedIds.includes(id)
        ? current.relatedIds.filter((item) => item !== id)
        : [...current.relatedIds, id],
    }));

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    const { fieldErrors } = validateArtifactValues(values);
    if (fieldErrors) {
      event.preventDefault();
      setClientErrors(fieldErrors);
      return;
    }
    setClientErrors(null);
  };

  const availableRelated = relatedOptions.filter((option) => option.id !== values.id);

  return (
    <form
      action={formAction}
      noValidate
      onSubmit={handleSubmit}
      className="flex flex-col gap-10"
    >
      {state.status === "error" && state.message ? (
        <p
          role="alert"
          className="rounded-md border border-danger/40 bg-danger/10 px-4 py-3 text-sm text-danger"
        >
          {state.message}
        </p>
      ) : null}

      <fieldset className="grid gap-6 sm:grid-cols-2">
        <legend className="mb-4 font-serif text-2xl text-ivory">Basics</legend>
        <FormField
          label="Id (also the QR code value)"
          htmlFor="id"
          error={errorFor("id")}
          hint="Lowercase letters, numbers and hyphens. Cannot be changed later."
        >
          <input
            {...bind("id")}
            value={values.id}
            readOnly={mode === "edit"}
            onChange={(event) => setText("id", event.target.value)}
            className={cn(inputClass, "h-11", mode === "edit" && "opacity-60")}
          />
        </FormField>
        <FormField label="Name" htmlFor="name" error={errorFor("name")}>
          <input
            {...bind("name")}
            value={values.name}
            onChange={(event) => setText("name", event.target.value)}
            className={cn(inputClass, "h-11")}
          />
        </FormField>
        <FormField label="Gallery" htmlFor="gallery" error={errorFor("gallery")}>
          <select
            {...bind("gallery")}
            value={values.gallery}
            onChange={(event) => setText("gallery", event.target.value)}
            className={cn(inputClass, "h-11")}
          >
            {GALLERY_LIST.map((gallery) => (
              <option key={gallery.id} value={gallery.id}>
                {gallery.name}
              </option>
            ))}
          </select>
        </FormField>
        <FormField label="Category" htmlFor="category" error={errorFor("category")}>
          <select
            {...bind("category")}
            value={values.category}
            onChange={(event) => setText("category", event.target.value)}
            className={cn(inputClass, "h-11")}
          >
            {CATEGORIES.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </FormField>
        <FormField label="Historical period" htmlFor="period" error={errorFor("period")}>
          <input
            {...bind("period")}
            value={values.period}
            onChange={(event) => setText("period", event.target.value)}
            className={cn(inputClass, "h-11")}
          />
        </FormField>
        <FormField label="Origin" htmlFor="origin" error={errorFor("origin")}>
          <input
            {...bind("origin")}
            value={values.origin}
            onChange={(event) => setText("origin", event.target.value)}
            className={cn(inputClass, "h-11")}
          />
        </FormField>
        <FormField label="Date (display text)" htmlFor="date" error={errorFor("date")}>
          <input
            {...bind("date")}
            value={values.date}
            onChange={(event) => setText("date", event.target.value)}
            className={cn(inputClass, "h-11")}
          />
        </FormField>
        <FormField
          label="Sort year"
          htmlFor="yearSort"
          error={errorFor("yearSort")}
          hint="Use a negative number for BCE, for example -196."
        >
          <input
            {...bind("yearSort")}
            inputMode="numeric"
            value={values.yearSort}
            onChange={(event) => setText("yearSort", event.target.value)}
            className={cn(inputClass, "h-11")}
          />
        </FormField>
      </fieldset>

      <fieldset className="flex flex-col gap-6">
        <legend className="mb-4 font-serif text-2xl text-ivory">Content</legend>
        <FormField label="Summary" htmlFor="summary" error={errorFor("summary")}>
          <textarea
            {...bind("summary")}
            rows={2}
            value={values.summary}
            onChange={(event) => setText("summary", event.target.value)}
            className={cn(inputClass, "py-3")}
          />
        </FormField>
        <FormField
          label="Description"
          htmlFor="description"
          error={errorFor("description")}
        >
          <textarea
            {...bind("description")}
            rows={6}
            value={values.description}
            onChange={(event) => setText("description", event.target.value)}
            className={cn(inputClass, "py-3")}
          />
        </FormField>
        <FormField
          label="Historical significance"
          htmlFor="significance"
          error={errorFor("significance")}
        >
          <textarea
            {...bind("significance")}
            rows={4}
            value={values.significance}
            onChange={(event) => setText("significance", event.target.value)}
            className={cn(inputClass, "py-3")}
          />
        </FormField>
        <FormField
          label="Interesting facts"
          htmlFor="facts"
          error={errorFor("facts")}
          hint="One fact per line. Between 3 and 5 facts."
        >
          <textarea
            {...bind("facts")}
            rows={5}
            value={values.facts}
            onChange={(event) => setText("facts", event.target.value)}
            className={cn(inputClass, "py-3")}
          />
        </FormField>
      </fieldset>

      <fieldset className="grid gap-6 sm:grid-cols-2">
        <legend className="mb-4 font-serif text-2xl text-ivory">Image</legend>
        <FormField
          label="Image path or URL"
          htmlFor="imageSrc"
          error={errorFor("imageSrc")}
          hint="A file in public/images/artifacts, such as /images/artifacts/name.jpg, or a Wikimedia URL."
          className="sm:col-span-2"
        >
          <input
            {...bind("imageSrc")}
            value={values.imageSrc}
            onChange={(event) => setText("imageSrc", event.target.value)}
            className={cn(inputClass, "h-11")}
          />
        </FormField>
        <FormField
          label="Alt text"
          htmlFor="imageAlt"
          error={errorFor("imageAlt")}
          className="sm:col-span-2"
        >
          <input
            {...bind("imageAlt")}
            value={values.imageAlt}
            onChange={(event) => setText("imageAlt", event.target.value)}
            className={cn(inputClass, "h-11")}
          />
        </FormField>
        <FormField label="Credit" htmlFor="imageCredit" error={errorFor("imageCredit")}>
          <input
            {...bind("imageCredit")}
            value={values.imageCredit}
            onChange={(event) => setText("imageCredit", event.target.value)}
            className={cn(inputClass, "h-11")}
          />
        </FormField>
        <FormField
          label="License"
          htmlFor="imageLicense"
          error={errorFor("imageLicense")}
        >
          <input
            {...bind("imageLicense")}
            value={values.imageLicense}
            onChange={(event) => setText("imageLicense", event.target.value)}
            className={cn(inputClass, "h-11")}
          />
        </FormField>
        <FormField
          label="Source page URL"
          htmlFor="imageSourceUrl"
          error={errorFor("imageSourceUrl")}
          className="sm:col-span-2"
        >
          <input
            {...bind("imageSourceUrl")}
            type="url"
            value={values.imageSourceUrl}
            onChange={(event) => setText("imageSourceUrl", event.target.value)}
            className={cn(inputClass, "h-11")}
          />
        </FormField>
      </fieldset>

      <fieldset className="flex flex-col gap-4">
        <legend className="mb-4 font-serif text-2xl text-ivory">Connections</legend>
        <p className="text-sm text-muted">Choose up to six related artifacts.</p>
        <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
          {availableRelated.map((option) => (
            <label
              key={option.id}
              className="flex cursor-pointer items-center gap-3 rounded-md border border-ivory/10 bg-surface px-3 py-2 text-sm text-ivory/90"
            >
              <input
                type="checkbox"
                checked={values.relatedIds.includes(option.id)}
                onChange={() => toggleRelated(option.id)}
                className="size-4 accent-gold"
              />
              {option.name}
            </label>
          ))}
        </div>
        {values.relatedIds.map((id) => (
          <input key={id} type="hidden" name="relatedIds" value={id} />
        ))}
        {errorFor("relatedIds") ? (
          <p className="text-sm text-danger">{errorFor("relatedIds")}</p>
        ) : null}
        <label className="mt-2 flex w-fit cursor-pointer items-center gap-3 text-sm text-ivory">
          <input
            type="checkbox"
            name="featured"
            checked={values.featured}
            onChange={(event) =>
              setValues((current) => ({ ...current, featured: event.target.checked }))
            }
            className="size-4 accent-gold"
          />
          Show on the landing page as a featured artifact
        </label>
      </fieldset>

      <div className="flex flex-wrap gap-3">
        <Button type="submit" loading={pending}>
          {mode === "create" ? "Create artifact" : "Save changes"}
        </Button>
        <Button href={ROUTES.admin} variant="ghost">
          Cancel
        </Button>
        {mode === "edit" ? (
          <Link
            href={`/artifacts/${values.id}`}
            className="self-center text-sm text-muted underline hover:text-gold"
          >
            View public page
          </Link>
        ) : null}
      </div>
    </form>
  );
}
