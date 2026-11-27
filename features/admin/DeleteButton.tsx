"use client";

import { useState, useTransition } from "react";
import { Trash2 } from "lucide-react";
import Button from "@/components/ui/Button";
import Modal from "@/components/ui/Modal";
import { useToast } from "@/context/ToastContext";
import { deleteArtifactAction } from "@/features/admin/actions";

interface DeleteButtonProps {
  id: string;
  name: string;
}

export default function DeleteButton({ id, name }: DeleteButtonProps) {
  const [open, setOpen] = useState(false);
  const [pending, startTransition] = useTransition();
  const { toast } = useToast();

  const confirmDelete = () => {
    startTransition(async () => {
      const result = await deleteArtifactAction(id);
      if (result.status === "success") {
        toast({ title: "Artifact deleted", description: name, variant: "success" });
        setOpen(false);
      } else {
        toast({
          title: "Could not delete",
          description: result.message,
          variant: "error",
        });
      }
    });
  };

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label={`Delete ${name}`}
        className="flex size-9 items-center justify-center rounded-md text-muted transition-colors hover:bg-danger/15 hover:text-danger"
      >
        <Trash2 className="size-4" aria-hidden="true" />
      </button>
      <Modal
        open={open}
        onClose={() => setOpen(false)}
        title="Delete artifact?"
        className="max-w-md"
      >
        <p className="text-muted">
          <span className="text-ivory">{name}</span> will be removed from the museum and
          from every related-artifact list. This cannot be undone.
        </p>
        <div className="mt-6 flex justify-end gap-3">
          <Button variant="ghost" onClick={() => setOpen(false)} disabled={pending}>
            Cancel
          </Button>
          <Button
            onClick={confirmDelete}
            loading={pending}
            className="bg-danger hover:bg-danger/80"
          >
            Delete
          </Button>
        </div>
      </Modal>
    </>
  );
}
