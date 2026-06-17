import { cn } from "@/lib/utils";
import Link from "next/link";

const Navmenu = ({
  dir,
  onClick,
}: {
  dir: "row" | "col";
  onClick?: () => void;
}) => {
  const items = [
    {
      key: "/",
      label: "Home",
    },
    {
      key: "/blog",
      label: "Blog",
    },
    {
      key: "https://www.instagram.com/oceanedstudy_abroad/",
      label: "Instagram",
    },
    {
      key: "https://chat.whatsapp.com/I0cA7TU7sjF7Uk1YRKlt4a",
      label: "WhatsApp",
    },
  ];
  // const { hash } = window.location;
  return (
    <ul
      className={cn(
        "hidden flex-auto items-center justify-center gap-4 px-0 py-[0.625rem] lg:flex lg:gap-8",
        dir === "col" && "flex flex-col items-start lg:hidden"
      )}
    >
      {items.map((item) => (
        <li key={item?.key}>
          <Link
            className={cn(
              "text-base font-medium leading-normal tracking-[-0.01rem] text-body hover:text-primary md:text-[0.9375rem]"
            )}
            href={`${item.key}`}
            onClick={onClick}
          >
            {item?.label}
          </Link>
        </li>
      ))}
    </ul>
  );
};

export default Navmenu;
