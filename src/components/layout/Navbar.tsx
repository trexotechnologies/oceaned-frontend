// import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
// import { useAuth } from "@hooks/useAuth";
// import useNavBg from "@/hooks/useNavBg";
// import UserButton from "@layout/dashboard/UserButton";
// import { cn } from "@/lib/utils";
import { Menu } from "lucide-react";
import Link from "next/link";
// import logo from "@/assets/brand/landscape blue long.png";
// import logo from "public/logo.png";
import { useState } from "react";
import Navmenu from "./NavMenu";
import { InstagramIcon, OceanedWhiteLogo, WhatsappIcon } from "@/icons";
import PaddingWrapper from "./PaddingWrapper";
// import Image from "next/image";

const Navbar = () => {
  // const background = useNavBg();
  const [open, setOpen] = useState(false);
  const openDrawer = () => setOpen(true);
  const closeDrawer = () => setOpen(false);
  // useEffect(() => {
  //   window.history.scrollRestoration = 'manual';
  // }, []);
  // const { isAuth } = useAuth();
  return (
    // <nav
    //   className={cn(
    //     "fixed left-0 top-0 z-10 m-auto flex w-dvw items-center justify-between  px-6 py-[1.3125rem] transition-all ease-out md:px-20 lg:px-10 xl:px-20",
    //     background > 0 && "shadow-xs"
    //   )}
    // >

    <header className="z-10 top-0 left-0 right-0 absolute pb-4 bg-primary  w-full ">
      <PaddingWrapper>
        <div className="flex w-full pt-4 items-center justify-between">
          <Link href="/" className="hidden shrink-0 min-[375px]:block">
            <OceanedWhiteLogo />
          </Link>
          <Link href="/" className="block shrink-0 min-[375px]:hidden">
            <OceanedWhiteLogo />
          </Link>

          {/* <Navmenu dir="row" /> */}
          <div className="relative block lg:hidden ">
            <Sheet>
              <SheetTrigger asChild>
                <Menu onClick={openDrawer} color="white" size={42}/>
              </SheetTrigger>
              {open && (
                <SheetContent>
                  <div className="w-full p-10">
                    <Navmenu dir="col" onClick={closeDrawer} />
                    <Separator className="my-4 bg-slate-950/50" />

                    {/* <div className="flex flex-col items-start justify-start gap-3 lg:hidden">
                      <Link href="https://tradia-merchant-frontend.dev.tradia.store/auth/login">
                        <Button
                          variant="ghost"
                          className="text-primary hover:text-primary"
                        >
                          Login
                        </Button>
                      </Link>
                      <Link href="https://tradia-merchant-frontend.dev.tradia.store/auth/signup">
                        <Button>Open an account</Button>
                      </Link>
                    </div> */}
                  </div>
                </SheetContent>
              )}
            </Sheet>
          </div>

          <div className="hidden items-center justify-center gap-8 lg:flex">
            <Link
              href="/"
              className="text-lg font-medium text-white/90 transition-colors hover:text-white"
            >
              Home
            </Link>
            <Link
              href="/blog"
              className="text-lg font-semibold text-white transition-colors hover:text-white/80"
            >
              Blog
            </Link>
            <Link href="https://www.instagram.com/oceanedstudy_abroad/">
              <div className="flex items-center gap-2 text-white">
                <InstagramIcon />
                <p className="text-lg font-medium">oceanedstudy_abroad</p>
              </div>
            </Link>
            <Link href="https://chat.whatsapp.com/I0cA7TU7sjF7Uk1YRKlt4a">
              <div className="flex items-center gap-2 text-white">
                <WhatsappIcon />
                <p className="text-lg font-medium">+66 62 464 9057</p>
              </div>
            </Link>
          </div>
        </div>
      </PaddingWrapper>
    </header>
    // </div>

    // </nav>
  );
};

export default Navbar;
