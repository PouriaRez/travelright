import Link from 'next/link';
import AuthButton from './Authentication/AuthButton';
import { ThemeChoice } from './ThemeChoice';
import { ThemeToggle } from './ThemeToggle';
import { UserMenu } from './UserMenu';
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '../../components/ui/sheet';
import {
  Menu,
  House,
  Plane,
  Target,
  NotebookPenIcon,
  type LucideIcon,
} from 'lucide-react';
import { auth } from '../../auth';

type NavItem = {
  label: string;
  href: string;
  icon: LucideIcon;
};

const NAV_ITEMS: NavItem[] = [
  { label: 'Home', href: '/', icon: House },
  { label: 'Plan', href: '/gather/information', icon: NotebookPenIcon },
  { label: 'Destinations', href: '/destinations', icon: Plane },
  { label: 'Mission', href: '/mission', icon: Target },
];

const WelcomeUser = ({ name }: { name?: string | null }) => {
  if (!name) return null;
  return (
    <div className="cursor-default px-4 text-sm font-medium text-muted-foreground md:px-0">
      Hi, <span className="text-foreground">{name}</span>
    </div>
  );
};

const NavLink = ({
  href,
  label,
  icon: Icon,
  iconSize,
  textClassName,
}: NavItem & { iconSize: number; textClassName: string }) => (
  <Link
    href={href}
    className="group flex items-center gap-2 text-muted-foreground transition-colors duration-200 hover:text-foreground"
  >
    <Icon
      size={iconSize}
      className="text-muted-foreground transition-colors duration-200 group-hover:text-foreground"
    />
    <span className={textClassName}>{label}</span>
  </Link>
);

const Navbar = async () => {
  const session = await auth();
  const user = session?.user;
  const username = user?.name;

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-border/80 bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between px-4 py-3 sm:px-6 sm:py-4">
        <div className="size-10 md:hidden" aria-hidden />

        <Link
          href="/"
          className="text-2xl font-semibold tracking-tight text-foreground"
        >
          TravelRight
        </Link>

        <div className="hidden items-center gap-10 md:flex">
          <div className="flex items-center gap-8 text-sm font-medium">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.href}
                {...item}
                iconSize={18}
                textClassName="text-sm font-medium"
              />
            ))}
          </div>
          <div className="flex items-center gap-3 border-l border-border pl-6">
            {user ? (
              <>
                <WelcomeUser name={username} />
                <UserMenu
                  name={user.name}
                  email={user.email}
                  image={user.image}
                />
              </>
            ) : (
              <>
                <ThemeToggle />
                <AuthButton />
              </>
            )}
          </div>
        </div>

        <div className="md:hidden">
          <Sheet>
            <SheetTrigger className="rounded-full p-2 text-foreground transition-colors hover:bg-muted">
              <Menu size={22} />
              <span className="sr-only">Open menu</span>
            </SheetTrigger>
            <SheetContent side="right" className="w-72">
              <SheetHeader className="flex flex-col items-start justify-center border-b border-border pb-4">
                <SheetTitle className="text-2xl font-semibold tracking-tight">
                  TravelRight
                </SheetTitle>
                <SheetDescription className="text-sm text-muted-foreground">
                  Planning made easy
                </SheetDescription>
              </SheetHeader>

              <div className="border-b border-border px-1 py-2">
                <WelcomeUser name={username} />
              </div>

              <div className="flex flex-col gap-4 p-4">
                {NAV_ITEMS.map((item) => (
                  <SheetClose
                    key={item.href}
                    nativeButton={false}
                    render={
                      <Link
                        href={item.href}
                        className="group flex w-full items-center gap-2 text-muted-foreground transition-colors duration-200 hover:text-foreground"
                      />
                    }
                  >
                    <item.icon
                      size={20}
                      className="text-muted-foreground transition-colors duration-200 group-hover:text-foreground"
                    />
                    <span className="text-xl font-medium">{item.label}</span>
                  </SheetClose>
                ))}
              </div>

              <div className="mt-auto flex flex-col gap-3 border-t border-border p-4">
                <ThemeChoice />
                <AuthButton />
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
