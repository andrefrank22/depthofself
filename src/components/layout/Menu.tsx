import { Button } from "@/components/ui/button"
import { mainLinks } from "@/data/links"
import { MenuIcon } from "lucide-react"
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetFooter,
  SheetHeader,
  SheetTrigger,
} from "@/components/ui/sheet"

export const Menu = () => {
  return (
    <Sheet>
      <SheetTrigger
        render={
          <button className="flex h-10 w-8 items-center justify-center text-primary">
            <MenuIcon size={30} />
          </button>
        }
      />
      <SheetContent>
        <SheetHeader>
          <div className="mt-12 grid gap-6">
            {mainLinks.map((item, i) => (
              <a
                key={i}
                href={item.href}
                className="rounded-2xl bg-muted/50 py-3 text-center font-medium text-foreground"
              >
                {item.name}
              </a>
            ))}
          </div>
        </SheetHeader>
        <SheetFooter>
          <SheetClose
            render={
              <Button variant="outline" size="lg">
                Close
              </Button>
            }
          />
        </SheetFooter>
      </SheetContent>
    </Sheet>
  )
}
