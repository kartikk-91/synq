import {
    Dialog,
    DialogTitle,
    DialogContent,
    DialogClose,
    DialogTrigger,
    DialogHeader,
    DialogFooter,
} from "@/components/ui/dialog";
import { useRemoveWorkspace } from "@/features/workspaces/api/use-remove-workspace";
import { useUpdateWorkspace } from "@/features/workspaces/api/use-update-workspace";
import { TrashIcon } from "lucide-react";
import { useState } from "react";
import { Input } from "./ui/input";
import { Button } from "./ui/button";
import { useWorkspaceId } from "@/hooks/use-workspace-id";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import { useConfirm } from "@/hooks/use-confirm";

interface PreferencesModalProps {
    open: boolean;
    setOpen: (open: boolean) => void;
    intialValue: string;
};

export const PreferencesModal = ({ open, setOpen, intialValue }: PreferencesModalProps) => {
    const router = useRouter();
    const workspaceId = useWorkspaceId();
    const [value, setValue] = useState(intialValue);
    const [editOpen, setEditOpen] = useState(false);
    const [ConfirmDialog, confirm] = useConfirm(
        "Are you sure?",
        "This action is irreversible and will delete all your data in this workspace."
    );

    const { mutate: updateWorkspace, isPending: isUpdatingWorkspace } = useUpdateWorkspace();
    const {
        mutate: removeWorkspace, isPending: isRemovingWorkspace,
    } = useRemoveWorkspace();


    const handleEdit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        if (value.length < 3) return;
        updateWorkspace({ id: workspaceId, name: value }, {
            onSuccess: () => {
                toast.success("Workspace updated successfully")
                setEditOpen(false);
            },
            onError: (error) => {
                toast.error("Error updating workspace: " + error.message)
            },
        });
    }

    const handleRemove =async () => {
        const ok = await confirm();
        if (!ok) return;
        removeWorkspace({ id: workspaceId }, {
            onSuccess: () => {
                toast.success("Workspace deleted successfully")
                router.replace("/");
                setOpen(false);
            },
            onError: (error) => {
                toast.error("Error deleting workspace: " + error.message)
            },
        });
    }

    return (
        <>
            <ConfirmDialog />
            <Dialog open={open} onOpenChange={setOpen}>
                <DialogContent className="p-0 bg-gray-50 overflow-hidden">
                    <DialogHeader className="p-4 border-b bg-white">
                        <DialogTitle>
                            {value}
                        </DialogTitle>
                    </DialogHeader>
                    <div className="px-4 pb-4 flex flex-col gap-y-2">
                        <Dialog open={editOpen} onOpenChange={setEditOpen}>
                            <DialogTrigger asChild>

                                <div className="px-5 py-4 bg-white rounded-lg border cursor-pointer hover:bg-gray-50">
                                    <div className="flex items-center justify-between">
                                        <p className="text-sm font-semibold">
                                            Workspace Name
                                        </p>
                                        <p className="text-sm text-[#1264a3] hover:underline font-semibold">Edit</p>
                                    </div>
                                    <p className="text-sm">
                                        {value}
                                    </p>
                                </div></DialogTrigger>

                            <DialogContent>
                                <DialogHeader>
                                    <DialogTitle>
                                        Rename this workspace
                                    </DialogTitle>
                                </DialogHeader>
                                <form className="space-y-4"
                                    onSubmit={handleEdit}>
                                    <Input value={value}
                                        disabled={isUpdatingWorkspace}
                                        onChange={(e) => setValue(e.target.value)}
                                        required
                                        autoFocus
                                        minLength={3}
                                        maxLength={80}
                                        placeholder="Workspace Name e.g. 'Work', 'Personal' " />
                                    <DialogFooter >
                                        <DialogClose asChild>
                                            <Button
                                                variant={"outline"}
                                                disabled={isUpdatingWorkspace}
                                                onClick={() => setEditOpen(false)}
                                            >
                                                Cancel
                                            </Button>
                                        </DialogClose>
                                        <Button
                                            disabled={isUpdatingWorkspace}

                                        >
                                            Save
                                        </Button>
                                    </DialogFooter>

                                </form>
                            </DialogContent>

                        </Dialog>
                        <button disabled={isRemovingWorkspace}
                            onClick={handleRemove}
                            className="flex item-center gap-x-2 px-5 py-4 bg-white rounded-lg border cursor-pointer hover:bg-gray-50 text-rose-600"
                        >
                            <TrashIcon className="size-4" />
                            <p className="text-sm font-semibold">Delete workspace</p>
                        </button>
                    </div>
                </DialogContent>
            </Dialog>

        </>
    );
};