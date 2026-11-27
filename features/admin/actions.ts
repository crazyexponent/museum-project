"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { formDataToValues, validateArtifactValues } from "@/features/admin/form";
import {
  ArtifactError,
  createArtifact,
  deleteArtifact,
  updateArtifact,
} from "@/lib/artifacts";
import { guardAdminAction } from "@/lib/auth";
import { ROUTES } from "@/lib/navigation";
import type { ActionState } from "@/types/action";

function failureState(error: unknown): ActionState {
  if (error instanceof ArtifactError) {
    if (error.code === "DUPLICATE") {
      return {
        status: "error",
        message: error.message,
        fieldErrors: { id: [error.message] },
      };
    }
    return { status: "error", message: error.message };
  }
  return {
    status: "error",
    message:
      "Could not save. This deployment may be read-only, so run the admin locally.",
  };
}

export async function createArtifactAction(
  _previous: ActionState,
  formData: FormData,
): Promise<ActionState> {
  const denied = await guardAdminAction();
  if (denied) return denied;

  const { data, fieldErrors } = validateArtifactValues(formDataToValues(formData));
  if (!data) {
    return {
      status: "error",
      message: "Please fix the highlighted fields.",
      fieldErrors,
    };
  }

  try {
    await createArtifact(data);
  } catch (error) {
    return failureState(error);
  }

  revalidatePath("/", "layout");
  redirect(`${ROUTES.admin}?notice=created`);
}

export async function updateArtifactAction(
  _previous: ActionState,
  formData: FormData,
): Promise<ActionState> {
  const denied = await guardAdminAction();
  if (denied) return denied;

  const { data, fieldErrors } = validateArtifactValues(formDataToValues(formData));
  if (!data) {
    return {
      status: "error",
      message: "Please fix the highlighted fields.",
      fieldErrors,
    };
  }

  try {
    await updateArtifact(data.id, data);
  } catch (error) {
    return failureState(error);
  }

  revalidatePath("/", "layout");
  redirect(`${ROUTES.admin}?notice=updated`);
}

export async function deleteArtifactAction(id: string): Promise<ActionState> {
  const denied = await guardAdminAction();
  if (denied) return denied;

  try {
    await deleteArtifact(id);
  } catch (error) {
    return failureState(error);
  }

  revalidatePath("/", "layout");
  return { status: "success", message: "Artifact deleted." };
}
