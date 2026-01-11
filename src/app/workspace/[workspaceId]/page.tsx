"use client";

import { useGetWorkspace } from "@/features/workspaces/api/use-get-workspace";
import { useWorkspaceId } from "@/hooks/use-workspace-id";

const WorkspaceIdPage = () => {
    const workSpaceId = useWorkspaceId();
    const {data}=useGetWorkspace({id:workSpaceId});
    return (
        <div>
            <h1>WorkSpace Id Page</h1>
        </div>
    );
}

export default WorkspaceIdPage;