"use client";

import { Button } from "@/components/ui/button";
import { useGetWorkspaceInfo } from "@/features/workspaces/api/use-get-workspace-info";
import { useJoin } from "@/features/workspaces/api/use-join";
import { useWorkspaceId } from "@/hooks/use-workspace-id";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import VerificationInput from "react-verification-input";
import { toast } from "sonner";



const JoinPage = () => {
    const workspaceId=useWorkspaceId();
    const router=useRouter();
    const {mutate,isPending}=useJoin();
    const {data,isLoading}=useGetWorkspaceInfo({id:workspaceId});
    

    const handleComplete=(value:string)=>{
        if(value.length<6) return;
        mutate({
            joinCode:value,
            workspaceId
        },
        {
            onSuccess:()=>{
                toast.success("Joined workspace successfully")
                router.replace("/workspace/"+workspaceId);
            },
            onError:(error)=>{
                toast.error("Error joining workspace: " + error.message)
            }
        })
    }

    if (isLoading) {
        return (
          <div className="flex h-full items-center justify-center bg-white">
            <div className="flex flex-col items-center gap-4 animate-fade-in">
              <div className="w-10 h-10 border-4 border-purple-500 border-t-transparent rounded-full animate-spin" />
              <p className="text-sm text-muted-foreground">Loading workspace...</p>
            </div>
          </div>
        );
    }
      
    
    return (
        <div className="h-full flex flex-col gap-y-8 items-center justify-center bg-white p-8 rounded-lg shadow-md">
            <Image src={"/synq.png"} 
                alt="synq"
                width={60}
                height={60}
            />     
            <div className="flex flex-col gap-y-4 items-center justify-center max-w-md">
                <div className="flex flex-col gap-y-2 items-center justify-center">
                    <h1 className="text-2xl font-bold">Join {data?.name}</h1>
                    <p className="text-md text-muted-foreground">Enter the workspace code to join</p>
                </div>
                <VerificationInput 
                onComplete={handleComplete}
                    classNames={{
                        container: "flex gap-x-2",
                        character: "uppercase h-auto rounded-md border border-gray-300 flex items-center justify-center text-lg font-medium text-gray-500",
                        characterSelected: "bg-white text-black",
                        characterInactive: "bg-muted",
                        characterFilled: "bg-white text-black",
                    }}
                    autoFocus
                    length={6}
                />
            </div>
            <div className="flex gap-x-4">
                    <Button variant={"outline"} size={"lg"} asChild>
                        <Link href={"/"}>
                            Back to home
                        </Link>
                    </Button>
            </div>
        </div>
    )

}
export default JoinPage;