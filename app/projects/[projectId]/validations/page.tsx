"use client";

import Link from "next/link";
import {
  ArrowLeft,
  CheckCircle2,
  ClipboardCheck,
  ExternalLink,
  Loader2,
  Plus,
  Trash2,
  XCircle,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import {
  createProductValidation,
  deleteProductValidation,
  getProjectValidations,
  updateProductValidation,
} from "@/lib/supabase/validations";
import type {
  ProductValidation,
  ValidationStatus,
  ValidationType,
} from "@/lib/supabase/validation-types";
import {
  validationStatusLabels,
  validationTypeLabels,
} from "@/lib/supabase/validation-types";
import { getValidationFormTemplate } from "@/lib/validation/validation-form-templates";
import {
  getValidationQualityWarnings,
  type ValidationQualityWarning,
} from "@/lib/validation/validation-quality";

import { getValidationMetricFields } from "@/lib/validation/validation-metrics";

type ValidationWorkspacePageProps = {
  params: Promise<{
    projectId: string;
  }>;
};

const validationTypes = Object.keys(validationTypeLabels) as ValidationType[];

const validationStatuses = Object.keys(
  validationStatusLabels,
) as ValidationStatus[];

type ValidationFormState = {
  validationType: ValidationType;
  title: string;
  status: ValidationStatus;
  sourceName: string;
  sourceUrl: string;
  price: string;
  rating: string;
  reviewCount: string;
  findings: string;
  painPoints: string;
  sellingAngles: string;
  metrics: Record<string, string>;
};

const emptyForm: ValidationFormState = {
  validationType: "amazon_competitor",
  title: "",
  status: "not_started",
  sourceName: "",
  sourceUrl: "",
  price: "",
  rating: "",
  reviewCount: "",
  findings: "",
  painPoints: "",
  sellingAngles: "",
  metrics: {},
};

function splitLines(value: string) {
  return value
    .split("\n")
    .map((item) => item.trim())
    .filter(Boolean);
}

function joinLines(items: string[]) {
  return items.join("\n");
}

function statusClasses(status: ValidationStatus) {
  if (status === "validated") {
    return "border-emerald-500/30 bg-emerald-500/10 text-emerald-300";
  }

  if (status === "rejected") {
    return "border-rose-500/30 bg-rose-500/10 text-rose-300";
  }

  if (status === "in_progress") {
    return "border-amber-500/30 bg-amber-500/10 text-amber-300";
  }

  return "border-slate-700 bg-slate-800 text-slate-300";
}

function statusIcon(status: ValidationStatus) {
  if (status === "validated") {
    return <CheckCircle2 size={15} />;
  }

  if (status === "rejected") {
    return <XCircle size={15} />;
  }

  return <ClipboardCheck size={15} />;
}

export default function ValidationWorkspacePage({
  params,
}: ValidationWorkspacePageProps) {
  const [projectId, setProjectId] = useState("");
  const [validations, setValidations] = useState<ProductValidation[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingValidationId, setEditingValidationId] = useState<string | null>(
    null,
  );
  const [form, setForm] = useState<ValidationFormState>(emptyForm);
  const editFormRef = useRef<HTMLDivElement | null>(null);
  const activeValidationCardRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    queueMicrotask(async () => {
      try {
        const resolvedParams = await params;
        setProjectId(resolvedParams.projectId);

        const data = await getProjectValidations(resolvedParams.projectId);
        setValidations(data);
      } catch (error) {
        console.error("Unable to load validations:", error);

        setErrorMessage(
          error instanceof Error
            ? error.message
            : "Unable to load validation workspace.",
        );
      } finally {
        setIsLoading(false);
      }
    });
  }, [params]);

  const searchParams = useSearchParams();
  const addParam = searchParams.get("add");
  const typeParam = searchParams.get("type");
  const addFormRef = useRef<HTMLDivElement | null>(null);
  const addTitleInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (addParam !== "1") {
      return;
    }

    const isValidType =
      typeParam && validationTypes.includes(typeParam as ValidationType);

    const frameId = window.requestAnimationFrame(() => {
      setErrorMessage(null);
      setEditingValidationId(null);

      setForm({
        ...emptyForm,
        validationType: isValidType
          ? (typeParam as ValidationType)
          : emptyForm.validationType,
      });

      setIsFormOpen(true);

      window.requestAnimationFrame(() => {
        addFormRef.current?.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });

        window.setTimeout(() => {
          addTitleInputRef.current?.focus();
        }, 350);
      });
    });

    return () => {
      window.cancelAnimationFrame(frameId);
    };
  }, [addParam, typeParam]);

  const activeTemplate = getValidationFormTemplate(form.validationType);

  const activeMetricFields = getValidationMetricFields(form.validationType);

  const [qualityWarnings, setQualityWarnings] = useState<
    ValidationQualityWarning[]
  >([]);

  function updateForm<K extends keyof ValidationFormState>(
    key: K,
    value: ValidationFormState[K],
  ) {
    setForm((current) => ({
      ...current,
      [key]: value,
    }));
  }

  function updateMetric(key: string, value: string) {
    setForm((current) => ({
      ...current,
      metrics: {
        ...current.metrics,
        [key]: value,
      },
    }));
  }

  function openCreateForm() {
    setErrorMessage(null);
    setEditingValidationId(null);
    setForm(emptyForm);
    setQualityWarnings([]);
    setIsFormOpen(true);

    requestAnimationFrame(() => {
      addFormRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });

      window.setTimeout(() => {
        addTitleInputRef.current?.focus();
      }, 250);
    });
  }

  function openEditForm(validation: ProductValidation) {
    setErrorMessage(null);
    setEditingValidationId(validation.id);

    setForm({
      validationType: validation.validation_type,
      title: validation.title,
      status: validation.status,
      sourceName: validation.source_name ?? "",
      sourceUrl: validation.source_url ?? "",
      price: validation.price?.toString() ?? "",
      rating: validation.rating?.toString() ?? "",
      reviewCount: validation.review_count?.toString() ?? "",
      findings: validation.findings ?? "",
      painPoints: joinLines(validation.pain_points),
      sellingAngles: joinLines(validation.selling_angles),
      metrics: validation.metrics ?? {},
    });

    setQualityWarnings([]);
    // 注意：编辑时不再打开顶部 Add form
    setIsFormOpen(false);

    // 等当前卡片下方的 Edit form 真正渲染出来后再滚动
    window.setTimeout(() => {
      editFormRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "center",
      });
    }, 50);
  }

  function closeForm(options?: { force?: boolean }) {
    if (isSaving && !options?.force) {
      return;
    }

    const cardToReturnTo = activeValidationCardRef.current;

    setIsFormOpen(false);
    setEditingValidationId(null);
    setForm(emptyForm);
    setQualityWarnings([]);
    setErrorMessage(null);

    window.setTimeout(() => {
      cardToReturnTo?.scrollIntoView({
        behavior: "smooth",
        block: "center",
      });
    }, 80);
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!projectId) {
      return;
    }

    const nextWarnings = getValidationQualityWarnings(form);
    if (nextWarnings.length > 0 && qualityWarnings.length === 0) {
      setQualityWarnings(nextWarnings);
      return;
    }

    setIsSaving(true);
    setErrorMessage(null);

    const input = {
      validationType: form.validationType,
      title: form.title.trim(),
      status: form.status,

      sourceName: form.sourceName.trim(),
      sourceUrl: form.sourceUrl.trim(),

      price: form.price ? Number(form.price) : null,
      rating: form.rating ? Number(form.rating) : null,
      reviewCount: form.reviewCount ? Number(form.reviewCount) : null,

      findings: form.findings.trim(),
      painPoints: splitLines(form.painPoints),
      sellingAngles: splitLines(form.sellingAngles),
      metrics: form.metrics,
    };

    try {
      if (!input.title) {
        throw new Error("Validation title is required.");
      }

      if (editingValidationId) {
        const updated = await updateProductValidation(
          editingValidationId,
          input,
        );

        setValidations((current) =>
          current.map((item) =>
            item.id === editingValidationId ? updated : item,
          ),
        );
      } else {
        const created = await createProductValidation({
          projectId,
          ...input,
        });

        setValidations((current) => [created, ...current]);
      }

      closeForm({ force: true });
    } catch (error) {
      console.error("Unable to save validation:", error);

      setErrorMessage(
        error instanceof Error ? error.message : "Unable to save validation.",
      );
    } finally {
      setIsSaving(false);
    }
  }

  async function handleDelete(validationId: string) {
    const confirmed = window.confirm(
      "Delete this validation record? This cannot be undone.",
    );

    if (!confirmed) {
      return;
    }

    try {
      await deleteProductValidation(validationId);

      setValidations((current) =>
        current.filter((item) => item.id !== validationId),
      );
    } catch (error) {
      console.error("Unable to delete validation:", error);

      setErrorMessage(
        error instanceof Error ? error.message : "Unable to delete validation.",
      );
    }
  }

  const validatedCount = validations.filter(
    (item) => item.status === "validated",
  ).length;

  const inProgressCount = validations.filter(
    (item) => item.status === "in_progress",
  ).length;

  const rejectedCount = validations.filter(
    (item) => item.status === "rejected",
  ).length;

  if (isLoading) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-slate-950 px-6 text-slate-100">
        <div className="flex items-center gap-3 text-sm text-slate-400">
          <Loader2 className="animate-spin" size={18} />
          Loading validation workspace...
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100">
      <div className="mx-auto max-w-7xl px-6 py-10 lg:py-14">
        <Link
          href={`/projects/${projectId}`}
          className="inline-flex items-center gap-2 text-sm text-slate-400 transition hover:text-slate-100"
        >
          <ArrowLeft size={17} />
          Back to project
        </Link>

        <div className="mt-8 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-500">
              <ClipboardCheck size={24} />
            </div>

            <p className="mt-5 text-sm font-medium text-indigo-300">
              VALIDATION WORKSPACE
            </p>

            <h1 className="mt-2 text-3xl font-semibold tracking-tight text-white">
              Turn AI assumptions into market evidence
            </h1>

            <p className="mt-3 max-w-3xl text-sm leading-6 text-slate-400">
              Record competitor pricing, review pain points, supplier checks, ad
              tests, and real marketplace observations before sourcing a
              product.
            </p>
          </div>

          <button
            type="button"
            onClick={openCreateForm}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-500 px-5 py-3 text-sm font-semibold text-white transition hover:bg-indigo-400"
          >
            <Plus size={17} />
            Add validation
          </button>
        </div>

        <section className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <StatCard label="Total records" value={validations.length} />
          <StatCard label="Validated" value={validatedCount} tone="success" />
          <StatCard
            label="In progress"
            value={inProgressCount}
            tone="warning"
          />
          <StatCard label="Rejected" value={rejectedCount} tone="danger" />
        </section>

        {errorMessage ? (
          <div className="mt-6 rounded-xl border border-rose-500/30 bg-rose-500/10 px-4 py-3 text-sm text-rose-200">
            {errorMessage}
          </div>
        ) : null}

        {isFormOpen && !editingValidationId ? (
          <section className="mt-8 rounded-2xl border border-indigo-500/30 bg-slate-900 p-6 sm:p-8">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 className="text-xl font-semibold text-white">
                  Add validation record
                </h2>

                <p className="mt-2 text-sm text-slate-400">
                  One record can represent one competitor, one review analysis,
                  one supplier sample, or one ad test.
                </p>
              </div>

              <button
                type="button"
                onClick={() => closeForm()}
                className="text-sm text-slate-400 transition hover:text-white"
              >
                Cancel
              </button>
            </div>

            <form onSubmit={handleSubmit} className="mt-7 grid gap-6">
              <div className="grid gap-6 md:grid-cols-2">
                <FormField label="Validation type">
                  <select
                    value={form.validationType}
                    onChange={(event) =>
                      updateForm(
                        "validationType",
                        event.target.value as ValidationType,
                      )
                    }
                    className="form-input"
                  >
                    {validationTypes.map((type) => (
                      <option key={type} value={type}>
                        {validationTypeLabels[type]}
                      </option>
                    ))}
                  </select>
                </FormField>

                <FormField label="Status">
                  <select
                    value={form.status}
                    onChange={(event) =>
                      updateForm(
                        "status",
                        event.target.value as ValidationStatus,
                      )
                    }
                    className="form-input"
                  >
                    {validationStatuses.map((status) => (
                      <option key={status} value={status}>
                        {validationStatusLabels[status]}
                      </option>
                    ))}
                  </select>
                </FormField>
              </div>

              <div className="rounded-xl border border-indigo-500/20 bg-indigo-500/10 p-4">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <p className="text-sm font-medium text-indigo-100">
                      What to collect for {activeTemplate.label}
                    </p>

                    <p className="mt-2 max-w-3xl text-sm leading-6 text-indigo-200/80">
                      {activeTemplate.helperText}
                    </p>

                    <ul className="mt-3 grid gap-1.5 text-xs leading-5 text-indigo-200/70 sm:grid-cols-2">
                      {activeTemplate.recommendedFields.map((field) => (
                        <li key={field}>• {field}</li>
                      ))}
                    </ul>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      setForm((current) => ({
                        ...current,
                        title: current.title || activeTemplate.suggestedTitle,
                        sourceName:
                          current.sourceName ||
                          activeTemplate.suggestedSourceName,
                      }));
                    }}
                    className="shrink-0 rounded-lg border border-indigo-400/30 px-3 py-2 text-xs font-semibold text-indigo-100 transition hover:bg-indigo-500/10"
                  >
                    Use suggestions
                  </button>
                </div>
              </div>

              <FormField
                label="Title"
                hint="Example: BlendJet 2 Amazon listing"
              >
                <input
                  ref={addTitleInputRef}
                  required
                  value={form.title}
                  onChange={(event) => updateForm("title", event.target.value)}
                  placeholder={activeTemplate.titlePlaceholder}
                  className="form-input"
                />
              </FormField>

              <div className="grid gap-6 md:grid-cols-2">
                <FormField label="Source name" hint="Optional">
                  <input
                    value={form.sourceName}
                    onChange={(event) =>
                      updateForm("sourceName", event.target.value)
                    }
                    placeholder={activeTemplate.sourceNamePlaceholder}
                    className="form-input"
                  />
                </FormField>

                <FormField label="Source URL" hint="Optional">
                  <input
                    type="url"
                    value={form.sourceUrl}
                    onChange={(event) =>
                      updateForm("sourceUrl", event.target.value)
                    }
                    placeholder="https://..."
                    className="form-input"
                  />
                </FormField>
              </div>

              {activeMetricFields.length > 0 ? (
                <div className="grid gap-6 md:grid-cols-3">
                  {activeMetricFields.map((field) => (
                    <FormField
                      key={field.key}
                      label={field.label}
                      hint={field.hint ?? "Optional"}
                    >
                      <input
                        type={field.type ?? "text"}
                        min={field.type === "number" ? "0" : undefined}
                        step={field.type === "number" ? "any" : undefined}
                        value={form.metrics[field.key] ?? ""}
                        onChange={(event) =>
                          updateMetric(field.key, event.target.value)
                        }
                        placeholder={field.placeholder}
                        className="form-input"
                      />
                    </FormField>
                  ))}
                </div>
              ) : null}

              <FormField
                label="Findings"
                hint="What did you learn from this validation?"
              >
                <textarea
                  rows={4}
                  value={form.findings}
                  onChange={(event) =>
                    updateForm("findings", event.target.value)
                  }
                  placeholder={activeTemplate.findingsPlaceholder}
                  className="form-input resize-y"
                />
              </FormField>

              <div className="grid gap-6 md:grid-cols-2">
                <FormField label="Pain points" hint="One pain point per line">
                  <textarea
                    rows={5}
                    value={form.painPoints}
                    onChange={(event) =>
                      updateForm("painPoints", event.target.value)
                    }
                    placeholder={"Leaking lid\nWeak battery\nHard to clean"}
                    className="form-input resize-y"
                  />
                </FormField>

                <FormField
                  label="Selling angles"
                  hint="One selling angle per line"
                >
                  <textarea
                    rows={5}
                    value={form.sellingAngles}
                    onChange={(event) =>
                      updateForm("sellingAngles", event.target.value)
                    }
                    placeholder={activeTemplate.sellingAnglesPlaceholder}
                    className="form-input resize-y"
                  />
                </FormField>
              </div>

              {qualityWarnings.length > 0 ? (
                <div className="rounded-xl border border-amber-500/30 bg-amber-500/10 p-4">
                  <p className="text-sm font-semibold text-amber-100">
                    This record can still be saved, but it is missing useful
                    evidence:
                  </p>

                  <ul className="mt-2 space-y-1.5 text-sm leading-6 text-amber-100/80">
                    {qualityWarnings.map((warning) => (
                      <li key={`${warning.field}-${warning.message}`}>
                        • {warning.message}
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}

              <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
                <button
                  type="button"
                  onClick={() => closeForm()}
                  disabled={isSaving}
                  className="rounded-xl border border-slate-700 px-4 py-2.5 text-sm font-semibold text-slate-200 transition hover:border-slate-500 disabled:opacity-60"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={isSaving}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-500 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-400 disabled:opacity-60"
                >
                  {isSaving ? (
                    <>
                      <Loader2 className="animate-spin" size={16} />
                      Saving...
                    </>
                  ) : qualityWarnings.length > 0 ? (
                    "Save anyway"
                  ) : (
                    "Add validation"
                  )}
                </button>
              </div>
            </form>
          </section>
        ) : null}

        <section className="mt-8">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl font-semibold text-white">
                Market evidence records
              </h2>
              <p className="mt-1 text-sm text-slate-400">
                Keep every important observation connected to this product
                project.
              </p>
            </div>
          </div>

          {validations.length === 0 ? (
            <div className="mt-5 rounded-2xl border border-dashed border-slate-700 bg-slate-900/40 p-10 text-center">
              <ClipboardCheck className="mx-auto text-slate-500" size={32} />
              <p className="mt-4 text-base font-medium text-white">
                No validation records yet
              </p>
              <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate-400">
                Start with one Amazon competitor, one low-star review analysis,
                or one supplier sample check.
              </p>

              <button
                type="button"
                onClick={openCreateForm}
                className="mt-6 inline-flex items-center gap-2 rounded-xl bg-indigo-500 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-400"
              >
                <Plus size={16} />
                Add first validation
              </button>
            </div>
          ) : (
            <div className="mt-5 grid gap-4">
              {validations.map((validation) => (
                <div key={validation.id} className="space-y-4">
                  <article
                    ref={
                      editingValidationId === validation.id
                        ? activeValidationCardRef
                        : undefined
                    }
                    className="rounded-2xl border border-slate-800 bg-slate-900/60 p-5"
                  >
                    <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="rounded-full bg-slate-800 px-2.5 py-1 text-xs font-medium text-slate-300">
                            {validationTypeLabels[validation.validation_type]}
                          </span>

                          <span
                            className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium ${statusClasses(
                              validation.status,
                            )}`}
                          >
                            {statusIcon(validation.status)}
                            {validationStatusLabels[validation.status]}
                          </span>
                        </div>

                        <h3 className="mt-4 text-lg font-semibold text-white">
                          {validation.title}
                        </h3>

                        {validation.source_name || validation.source_url ? (
                          <div className="mt-2 flex flex-wrap items-center gap-2 text-sm text-slate-400">
                            {validation.source_name ? (
                              <span>{validation.source_name}</span>
                            ) : null}

                            {validation.source_url ? (
                              <a
                                href={validation.source_url}
                                target="_blank"
                                rel="noreferrer"
                                className="inline-flex items-center gap-1 text-indigo-300 transition hover:text-indigo-200"
                              >
                                Open source
                                <ExternalLink size={14} />
                              </a>
                            ) : null}
                          </div>
                        ) : null}

                        {validation.findings ? (
                          <p className="mt-4 max-w-3xl text-sm leading-6 text-slate-300">
                            {validation.findings}
                          </p>
                        ) : null}

                        {validation.pain_points.length > 0 ? (
                          <TagList
                            label="Pain points"
                            items={validation.pain_points}
                            tone="danger"
                          />
                        ) : null}

                        {validation.selling_angles.length > 0 ? (
                          <TagList
                            label="Selling angles"
                            items={validation.selling_angles}
                            tone="success"
                          />
                        ) : null}
                      </div>

                      <div className="flex shrink-0 flex-col gap-4 lg:items-end">
                        <div className="flex gap-4 text-sm">
                          {validation.price !== null ? (
                            <Metric
                              label="Price"
                              value={`$${validation.price}`}
                            />
                          ) : null}

                          {validation.rating !== null ? (
                            <Metric
                              label="Rating"
                              value={`${validation.rating}/5`}
                            />
                          ) : null}

                          {validation.review_count !== null ? (
                            <Metric
                              label="Reviews"
                              value={validation.review_count.toLocaleString()}
                            />
                          ) : null}
                        </div>

                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => openEditForm(validation)}
                            className="rounded-lg border border-slate-700 px-3 py-2 text-xs font-medium text-slate-200 transition hover:border-indigo-400 hover:text-white"
                          >
                            Edit
                          </button>

                          <button
                            type="button"
                            onClick={() => handleDelete(validation.id)}
                            className="inline-flex items-center gap-1.5 rounded-lg border border-rose-500/30 px-3 py-2 text-xs font-medium text-rose-300 transition hover:bg-rose-500/10"
                          >
                            <Trash2 size={14} />
                            Delete
                          </button>
                        </div>
                      </div>
                    </div>
                  </article>

                  {editingValidationId === validation.id ? (
                    <div
                      ref={editFormRef}
                      className="rounded-2xl border border-indigo-500/30 bg-slate-900 p-6 sm:p-8"
                    >
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <h2 className="text-xl font-semibold text-white">
                            Edit validation record
                          </h2>

                          <p className="mt-2 text-sm text-slate-400">
                            Update this evidence record without leaving its
                            place in the list.
                          </p>
                        </div>

                        <button
                          type="button"
                          onClick={() => closeForm()}
                          disabled={isSaving}
                          className="text-sm text-slate-400 transition hover:text-white disabled:opacity-60"
                        >
                          Cancel
                        </button>
                      </div>

                      <form onSubmit={handleSubmit} className="mt-7 grid gap-6">
                        <div className="grid gap-6 md:grid-cols-2">
                          <FormField label="Validation type">
                            <select
                              value={form.validationType}
                              onChange={(event) =>
                                updateForm(
                                  "validationType",
                                  event.target.value as ValidationType,
                                )
                              }
                              className="form-input"
                            >
                              {validationTypes.map((type) => (
                                <option key={type} value={type}>
                                  {validationTypeLabels[type]}
                                </option>
                              ))}
                            </select>
                          </FormField>

                          <FormField label="Status">
                            <select
                              value={form.status}
                              onChange={(event) =>
                                updateForm(
                                  "status",
                                  event.target.value as ValidationStatus,
                                )
                              }
                              className="form-input"
                            >
                              {validationStatuses.map((status) => (
                                <option key={status} value={status}>
                                  {validationStatusLabels[status]}
                                </option>
                              ))}
                            </select>
                          </FormField>
                        </div>

                        <FormField
                          label="Title"
                          hint="Example: BlendJet 2 Amazon listing"
                        >
                          <input
                            required
                            value={form.title}
                            onChange={(event) =>
                              updateForm("title", event.target.value)
                            }
                            placeholder="e.g. BlendJet 2 Amazon listing"
                            className="form-input"
                          />
                        </FormField>

                        <div className="grid gap-6 md:grid-cols-2">
                          <FormField label="Source name" hint="Optional">
                            <input
                              value={form.sourceName}
                              onChange={(event) =>
                                updateForm("sourceName", event.target.value)
                              }
                              placeholder="e.g. Amazon US"
                              className="form-input"
                            />
                          </FormField>

                          <FormField label="Source URL" hint="Optional">
                            <input
                              type="url"
                              value={form.sourceUrl}
                              onChange={(event) =>
                                updateForm("sourceUrl", event.target.value)
                              }
                              placeholder="https://..."
                              className="form-input"
                            />
                          </FormField>
                        </div>

                        {activeMetricFields.length > 0 ? (
                          <div className="grid gap-6 md:grid-cols-3">
                            {activeMetricFields.map((field) => (
                              <FormField
                                key={field.key}
                                label={field.label}
                                hint={field.hint ?? "Optional"}
                              >
                                <input
                                  type={field.type ?? "text"}
                                  min={
                                    field.type === "number" ? "0" : undefined
                                  }
                                  step={
                                    field.type === "number" ? "any" : undefined
                                  }
                                  value={form.metrics[field.key] ?? ""}
                                  onChange={(event) =>
                                    updateMetric(field.key, event.target.value)
                                  }
                                  placeholder={field.placeholder}
                                  className="form-input"
                                />
                              </FormField>
                            ))}
                          </div>
                        ) : null}

                        <FormField
                          label="Findings"
                          hint="What did you learn from this validation?"
                        >
                          <textarea
                            rows={4}
                            value={form.findings}
                            onChange={(event) =>
                              updateForm("findings", event.target.value)
                            }
                            placeholder="e.g. Product is priced at $29.99, but many low-star reviews complain about leaking lids."
                            className="form-input resize-y"
                          />
                        </FormField>

                        <div className="grid gap-6 md:grid-cols-2">
                          <FormField
                            label="Pain points"
                            hint="One pain point per line"
                          >
                            <textarea
                              rows={5}
                              value={form.painPoints}
                              onChange={(event) =>
                                updateForm("painPoints", event.target.value)
                              }
                              placeholder={
                                "Leaking lid\nWeak battery\nHard to clean"
                              }
                              className="form-input resize-y"
                            />
                          </FormField>

                          <FormField
                            label="Selling angles"
                            hint="One selling angle per line"
                          >
                            <textarea
                              rows={5}
                              value={form.sellingAngles}
                              onChange={(event) =>
                                updateForm("sellingAngles", event.target.value)
                              }
                              placeholder={
                                "USB-C fast charging\nQuiet motor\nLeak-proof travel lid"
                              }
                              className="form-input resize-y"
                            />
                          </FormField>
                        </div>

                        <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
                          <button
                            type="button"
                            onClick={() => closeForm()}
                            disabled={isSaving}
                            className="rounded-xl border border-slate-700 px-4 py-2.5 text-sm font-semibold text-slate-200 transition hover:border-slate-500 disabled:opacity-60"
                          >
                            Cancel
                          </button>

                          <button
                            type="submit"
                            disabled={isSaving}
                            className="inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-500 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-400 disabled:opacity-60"
                          >
                            {isSaving ? (
                              <>
                                <Loader2 className="animate-spin" size={16} />
                                Saving...
                              </>
                            ) : (
                              "Save changes"
                            )}
                          </button>
                        </div>
                      </form>
                    </div>
                  ) : null}
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </main>
  );
}

function FormField({
  label,
  hint,
  children,
}: {
  label: string;
  hint?: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="text-sm font-medium text-white">{label}</span>

      {hint ? (
        <span className="mt-1 block text-xs text-slate-500">{hint}</span>
      ) : null}

      <div className="mt-3">{children}</div>
    </label>
  );
}

function StatCard({
  label,
  value,
  tone = "default",
}: {
  label: string;
  value: number;
  tone?: "default" | "success" | "warning" | "danger";
}) {
  const toneClasses = {
    default: "border-slate-800 bg-slate-900/60",
    success: "border-emerald-500/20 bg-emerald-500/5",
    warning: "border-amber-500/20 bg-amber-500/5",
    danger: "border-rose-500/20 bg-rose-500/5",
  };

  return (
    <div className={`rounded-2xl border p-5 ${toneClasses[tone]}`}>
      <p className="text-sm text-slate-400">{label}</p>
      <p className="mt-2 text-3xl font-semibold text-white">{value}</p>
    </div>
  );
}

function Metric({ label, value }: { label: string; value: string }) {
  return (
    <div className="text-right">
      <p className="text-xs text-slate-500">{label}</p>
      <p className="mt-1 text-sm font-semibold text-white">{value}</p>
    </div>
  );
}

function TagList({
  label,
  items,
  tone,
}: {
  label: string;
  items: string[];
  tone: "danger" | "success";
}) {
  const classes =
    tone === "danger"
      ? "border-rose-500/20 bg-rose-500/10 text-rose-200"
      : "border-emerald-500/20 bg-emerald-500/10 text-emerald-200";

  return (
    <div className="mt-5">
      <p className="text-xs font-medium uppercase tracking-wide text-slate-500">
        {label}
      </p>

      <div className="mt-2 flex flex-wrap gap-2">
        {items.map((item) => (
          <span
            key={item}
            className={`rounded-full border px-2.5 py-1 text-xs ${classes}`}
          >
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}
