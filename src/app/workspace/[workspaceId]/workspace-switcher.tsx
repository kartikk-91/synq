import { useGetWorkspace } from "@/features/workspaces/api/use-get-workspace";
import { useWorkspaceId } from "@/hooks/use-workspace-id"

import { Button } from "@/components/ui/button"
import {
    DropdownMenu,
    DropdownMenuItem,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
    DropdownMenuContent
} from "@/components/ui/dropdown-menu"
import { useGetWorkspaces } from "@/features/workspaces/api/use-get-workspaces";
import { useCreateWorkspaceModal } from "@/features/workspaces/store/use-create-workspace-modal";
import { Loader, Plus } from "lucide-react";
import { useRouter } from "next/navigation";


export const WorkspaceSwitcher = () => {
    const router = useRouter();
    const workspaceId = useWorkspaceId();
    const { data: workspaces, isLoading: workspacesLoading } = useGetWorkspaces();
    const { data: workspace, isLoading: workspaceLoading } = useGetWorkspace({ id: workspaceId });

    const [_open, setOpen] = useCreateWorkspaceModal();

    const filteredWorkspaces = workspaces?.filter(w => w._id !== workspaceId);
    return (
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <Button className="size-9 relative overflow-hidden bg-[#ABABAD] hover:bg-[#ABABAD]/80 text-slate-800 font-semibold text-xl">
                    {
                        workspaceLoading ? <Loader className="size-5 animate-spin shrink-0" /> : workspace?.name.charAt(0).toUpperCase()
                    }
                </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent side="bottom" align="start" className="w-64">
                <DropdownMenuItem
                    onClick={() => router.push(`/workspace/${workspaceId}`)}
                    className="cursor-pointer flex-col justify-start items-start capitalize "
                >
                    {workspace?.name}
                    <span className="text-xs text-muted-foreground">
                        Active workspace</span>
                </DropdownMenuItem>
                {
                    filteredWorkspaces?.map((w) => (
                        <DropdownMenuItem
                            key={w._id}
                            onClick={() => router.push(`/workspace/${w._id}`)}
                            className="cursor-pointer capitalize overflow-hidden truncate"
                        >
                            <div className="shrink-0 size-9 relative overflow-hidden bg-[#616061]
                    text-white font-semibold text-lg rounded-md flex items-center justify-center">
                                {w.name.charAt(0).toUpperCase()}
                            </div>
                            <p className="truncate">{w.name}</p>
                        </DropdownMenuItem>
                    ))
                }
                <DropdownMenuItem
                    className="cursor-pointer"
                    onClick={() => setOpen(true)}
                >
                    <div className="size-9 relative overflow-hidden bg-[#F2F2F2]p
                    text-slate-800 font-semibold text-lg rounded-md flex items-center justify-center">
                        <Plus className="size-5" />
                    </div>
                    Create a new workspace
                </DropdownMenuItem>
            </DropdownMenuContent>
        </DropdownMenu>
    )
}