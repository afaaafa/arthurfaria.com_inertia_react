const navItems: Array<{
  label: string;
  href: string;
  icon: string;
  isImage?: boolean;
  target?: string;
}> = [
  { label: "Home", href: "/", icon: "/Home.svg" },
  { label: "Contact", href: "#contact", icon: "/Direct.svg" },
  { label: "Posts", href: "https://afaaafa.substack.com", icon: "/Explore.svg", target: "_blank" },
  { label: "Profile", href: "#profile", icon: "/profile.jpg", isImage: true }

];

export function NavSidebar() {
  return (
    <aside
      className="group fixed left-0 top-0 z-10 h-screen flex flex-col justify-center overflow-hidden py-4 transition-[width] duration-200 ease-out hover:w-[200px]"
      style={{ backgroundColor: "var(--page-bg)" }}
    >
      <nav
        className="flex flex-col gap-0.5 overflow-hidden px-3"
        aria-label="Sidebar"
      >
        {navItems.map((item) => (
          <a
            key={item.label}
            href={item.href}
            target={item.target ?? "_self"}
            className={`${item.label === "Profile" ? "mt-4" : ""} flex items-center gap-3 rounded-lg py-2.5 px-3 text-neutral-300 transition-colors hover:bg-[#25282C] hover:text-white`}
          >
            {item.isImage ? (
              <img
                src={item.icon}
                alt=""
                className="h-8 w-8 shrink-0 rounded-full object-cover"
                width={32}
                height={32}
              />
            ) : (
              <img
                src={item.icon}
                alt=""
                className="h-8 w-8 shrink-0 object-contain"
                width={32}
                height={32}
              />
            )}
            <span
              className="font-instagram max-w-0 overflow-hidden whitespace-nowrap text-lg font-medium opacity-0 transition-all duration-200 group-hover:max-w-[12rem] group-hover:opacity-100"
            >
              {item.label}
            </span>
          </a>
        ))}
      </nav>
    </aside>
  );
}