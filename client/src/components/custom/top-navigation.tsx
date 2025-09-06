import { Menu } from 'lucide-react'
import type { THeader, TLink } from '../../types'

import { Button } from '@/components/ui/button'
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
} from '@/components/ui/navigation-menu'
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet'
import { ThemeToggle } from './theme-toggle'

interface ITopNavigationProps {
  header?: THeader
}

export function TopNavigation({ header }: Readonly<ITopNavigationProps>) {
  if (!header) return null
  const { logo, navItems, cta } = header
  const imageUrl = 'http://localhost:1337' + logo.image.url
  return (
    <section className="container mx-auto py-4">
      {/* Desktop Menu */}
      <nav className="hidden justify-between lg:flex">
        <div className="flex items-center gap-6">
          {/* Logo */}
          <a
            href={logo.href}
            className="flex items-center gap-2"
            target={logo.isExternal ? '_blank' : undefined}
            rel={logo.isExternal ? 'noopener noreferrer' : undefined}
          >
            {imageUrl && (
              <img
                src={imageUrl}
                className="max-h-8 dark:invert"
                alt={logo.image.alternativeText || logo.label}
              />
            )}
            <span className="text-lg font-semibold tracking-tighter">
              {logo.label}
            </span>
          </a>
          <div className="flex items-center">
            <NavigationMenu>
              <NavigationMenuList>
                {navItems.map((item) => renderNavItem(item))}
              </NavigationMenuList>
            </NavigationMenu>
          </div>
        </div>
        <div className="flex gap-2">
          <Button
            asChild
            variant={cta.type === 'PRIMARY' ? 'default' : 'outline'}
            size="default"
          >
            <a
              href={cta.href}
              target={cta.isExternal ? '_blank' : undefined}
              rel={cta.isExternal ? 'noopener noreferrer' : undefined}
            >
              {cta.label}
            </a>
          </Button>
          <ThemeToggle />
        </div>
      </nav>

      {/* Mobile Menu */}
      <div className="block lg:hidden mx-2">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <a
            href={logo.href}
            className="flex items-center gap-2"
            target={logo.isExternal ? '_blank' : undefined}
            rel={logo.isExternal ? 'noopener noreferrer' : undefined}
          >
            <img
              src={imageUrl}
              className="max-h-8 dark:invert"
              alt={logo.image.alternativeText || logo.label}
            />
          </a>
          <div className="flex gap-2">
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="outline" size="icon">
                  <Menu className="size-4" />
                </Button>
              </SheetTrigger>

              <SheetContent className="overflow-y-auto">
                <SheetHeader>
                  <SheetTitle>
                    <a
                      href={logo.href}
                      className="flex items-center gap-2"
                      target={logo.isExternal ? '_blank' : undefined}
                      rel={logo.isExternal ? 'noopener noreferrer' : undefined}
                    >
                      <img
                        src={imageUrl}
                        className="max-h-8 dark:invert"
                        alt={logo.image.alternativeText || logo.label}
                      />
                    </a>
                  </SheetTitle>
                </SheetHeader>
                <div className="flex flex-col gap-6 p-4">
                  <div className="flex w-full flex-col gap-4">
                    {navItems.map((item) => renderMobileNavItem(item))}
                  </div>

                  <div className="flex flex-col gap-3">
                    <Button
                      asChild
                      variant={cta.type === 'PRIMARY' ? 'default' : 'outline'}
                    >
                      <a
                        href={cta.href}
                        target={cta.isExternal ? '_blank' : undefined}
                        rel={cta.isExternal ? 'noopener noreferrer' : undefined}
                      >
                        {cta.label}
                      </a>
                    </Button>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
            <ThemeToggle />
          </div>
        </div>
      </div>
    </section>
  )
}

const renderNavItem = (item: TLink) => {
  return (
    <NavigationMenuItem key={item.id}>
      <NavigationMenuLink
        href={item.href}
        target={item.isExternal ? '_blank' : undefined}
        rel={item.isExternal ? 'noopener noreferrer' : undefined}
        className="bg-background hover:bg-muted hover:text-accent-foreground group inline-flex h-10 w-max items-center justify-center rounded-md px-4 py-2 text-sm font-medium transition-colors"
      >
        {item.label}
      </NavigationMenuLink>
    </NavigationMenuItem>
  )
}

const renderMobileNavItem = (item: TLink) => {
  return (
    <a
      key={item.id}
      href={item.href}
      target={item.isExternal ? '_blank' : undefined}
      rel={item.isExternal ? 'noopener noreferrer' : undefined}
      className="text-md font-semibold"
    >
      {item.label}
    </a>
  )
}
