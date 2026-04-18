import { SignedIn, SignedOut, SignInButton, UserButton } from "@clerk/nextjs";
import { Button } from "./ui/button";
import Link from "next/link";
import Image from "next/image";
import { PenBox, LayoutDashboard } from "lucide-react";
import { checkUser } from "@/lib/checkUser";
const Header = async () => {
  await checkUser();
  return (
     <div className="fixed top-0 w-full bg-white/80 backdrop-blur-md z-50 border-b">
      <nav className="container mx-auto px-4 py-4 flex items-center justify-between">
        <Link href="/">
          <Image
            src={"/logo.png.jpg"}
            alt="Fingence Logo"
            width={200}
            height={60}
            className="h-12 w-auto object-contain"
          />
        </Link>
        <div className = "flex items-center space-x-4">
          <SignedIn>
       <Link href = {"/dashboard"} className = "text-gray-600 hover:text-blue-600 flex items-center gap-2">
       <Button>
        <LayoutDashboard size = {18}/>
        <span className="hidden md:inline">Dashboard</span>

       </Button>

       </Link>
       <Link href = {"/transaction/create"}>
       <Button variant = "outline" className = "flex items-center gap-2">
        <PenBox size = {18}/>
        <span className="hidden md:inline">Add Transaction</span>

       </Button>

       </Link>

          </SignedIn>
      <SignedOut>
             <SignInButton forceRedirectUrl="/dashboard">
                <Button variant = "outline">
                    LogIn
                </Button>
             </SignInButton>
            </SignedOut>
            <SignedIn>
              <UserButton apppearance = {{
                elements : {
                  avatarBox : "w-10 h-10",
                },
              }}/>
            </SignedIn>
            </div>
    </nav>
</div>
  )
}

export default Header;
