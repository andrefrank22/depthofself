import { mainLinks } from "@/data/links"
import { MenuIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import { ChevronRightIcon } from "lucide-react"
import { ModeToggle } from "@/components/layout/ModeToggle"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

export const Menu = () => {
  return (
    <div className="grid gap-6">
      <DropdownMenu>
        <DropdownMenuTrigger
          render={<Button variant="outline" size="icon-lg" aria-label="Open main menu" />}
        >
          <MenuIcon />
        </DropdownMenuTrigger>

        <DropdownMenuContent align="end" className="w-56 p-3">
          <DropdownMenuGroup>
            <DropdownMenuLabel>Main</DropdownMenuLabel>
            {mainLinks.map((item) => (
              <DropdownMenuItem
                key={item.name}
                className={"justify-between py-2"}
                render={<a href={item.href} />}
              >
                {item.name} {<ChevronRightIcon className="opacity-50" />}
              </DropdownMenuItem>
            ))}
          </DropdownMenuGroup>

          <DropdownMenuSeparator />

          <DropdownMenuGroup className="pt-2">
            <div className="flex items-center justify-between">
              <DropdownMenuLabel>Theme</DropdownMenuLabel>
              <ModeToggle />
            </div>
          </DropdownMenuGroup>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  )
}
