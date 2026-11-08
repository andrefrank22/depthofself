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
        <DropdownMenuTrigger render={<Button variant="outline" size="icon-lg" />}>
          <MenuIcon />
        </DropdownMenuTrigger>

        <DropdownMenuContent align="end" className="w-54 p-2">
          <DropdownMenuGroup>
            <DropdownMenuLabel className="font-normal">Main</DropdownMenuLabel>
            {mainLinks.map((item) => (
              <DropdownMenuItem key={item.name} className={"justify-between"}>
                {item.name} {<ChevronRightIcon />}
              </DropdownMenuItem>
            ))}
          </DropdownMenuGroup>

          <DropdownMenuSeparator />

          <div className="mt-1 flex items-center justify-between px-2 py-2">
            <span className="text-xs font-medium text-muted-foreground">Theme</span>
            <ModeToggle />
          </div>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  )
}
