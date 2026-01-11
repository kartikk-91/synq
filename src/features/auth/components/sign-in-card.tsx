import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import {FcGoogle} from "react-icons/fc";
import {FaGithub} from "react-icons/fa";
import { SignInFlow } from "../types";
import { useState } from "react";
import { useAuthActions } from "@convex-dev/auth/react";
import {TriangleAlert} from "lucide-react"

interface SignInCardProps {
    setState:(state:SignInFlow)=>void;
}

export const SignInCard = ({setState}:SignInCardProps) => {
    const [email,setEmail]=useState("");
    const [password,setPassword]=useState("");
    const { signIn } = useAuthActions();
    const [pending ,setPending]=useState(false);
    const [error,setError]=useState("");


    return (
       <Card className="w-full h-full p-8">
            <CardHeader className="px-0 pt-8">
                <CardTitle>Login to continue</CardTitle>
                <CardDescription>
                Use your email or another service to continue
            </CardDescription>
            </CardHeader>
            {
              !!error && (
                <div className="flex items-center gap-x-2.5 text-red-500 mb-6">
                    <TriangleAlert className="size-5"/>
                    <p>{error}</p>
                </div>
              )
            }
            <CardContent className="space-y-5 px-0 pb-0">
                <form className="space-y-2.5"
                    onSubmit={(event) => {
                      event.preventDefault();
                      setPending(true);
                      const formData = new FormData(event.currentTarget);
                      console.log(event.currentTarget);
                      void signIn("password", formData).
                      catch(()=>setError("Invalid email or password"))
                      .finally(()=>setPending(false));
                    }}
                >
                    
                    <input
                      value={email}
                      onChange={(e) => {setEmail(e.target.value)}}
                      disabled={pending}
                    name="email" placeholder="Email" type="text" 
                    className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-base ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 md:text-sm" />
                    <input
                      value={password}
                      onChange={(e) => {setPassword(e.target.value)}}
                      disabled={pending}
                    name="password" placeholder="Password" type="password" 
                    className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-base ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 md:text-sm"
                    />
                    <Input name="flow" type="hidden" value={"signIn"} />
                    <Button type="submit" className="w-full" size="lg" disabled={pending}>
                        Continue
                    </Button>
                </form>
                <Separator/>
                <div className="flex flex-col gap-y-2.5">
                    <Button
                        disabled={pending}
                        onClick={()=>{
                            setPending(true);
                            signIn("google")
                            .finally(()=>setPending(false));
                        }}
                        variant="outline"
                        size="lg"
                        className="w-full relative"
                    >
                        <FcGoogle className="size-5 top-3 left-2.5 absolute" />
                        Continue with Google
                    </Button>
                    <Button
                        disabled={pending}
                        onClick={() => {
                            setPending(true);
                            signIn("github")
                            .finally(()=>setPending(false));
                        }}
                        variant="outline"
                        size="lg"
                        className="w-full relative"
                    >
                        <FaGithub className="size-5 absolute left-2.5 top-3"/>
                        Continue with Github
                    </Button>
                </div>
                <p className="text-xs text-muted-foreground">
                    Don&apos;t have an account?{" "} <span 
                    onClick={()=>setState("signUp")}
                    className="text-sky-700 hover:underline cursor-pointer">Sign up</span>
                </p>
            </CardContent>
       </Card>
    );
};