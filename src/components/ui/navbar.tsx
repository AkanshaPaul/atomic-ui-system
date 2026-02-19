import * as React from "react"
import { cn } from "../../lib/utils"

const Navbar = React.forwardRef<
    HTMLDivElement,
    React.HTMLAttributes<HTMLDivElement>
>(({ className, children, ...props }, ref) => (
    <header
        ref={ref}
        className={cn(
            "sticky top-0 z-50 w-full border-b border-slate-200 bg-white/80 backdrop-blur-md",
            className
        )}
        {...props}
    >
        <div className="container mx-auto flex h-16 items-center justify-between px-4">
            {children}
        </div>
    </header>
))
Navbar.displayName = "Navbar"

const NavbarBrand = React.forwardRef<
    HTMLDivElement,
    React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
    <div
        ref={ref}
        className={cn(
            "flex items-center gap-2 text-lg font-bold tracking-tight text-slate-900",
            className
        )}
        {...props}
    />
))
NavbarBrand.displayName = "NavbarBrand"

const NavbarContent = React.forwardRef<
    HTMLDivElement,
    React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
    <div
        ref={ref}
        className={cn(
            "hidden md:flex items-center gap-6 text-sm font-medium text-slate-600",
            className
        )}
        {...props}
    />
))
NavbarContent.displayName = "NavbarContent"

const NavbarItem = React.forwardRef<
    HTMLDivElement,
    React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
    <div
        ref={ref}
        className={cn(
            "transition-colors hover:text-slate-900 cursor-pointer",
            className
        )}
        {...props}
    />
))
NavbarItem.displayName = "NavbarItem"

const NavbarActions = React.forwardRef<
    HTMLDivElement,
    React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
    <div
        ref={ref}
        className={cn("flex items-center gap-4", className)}
        {...props}
    />
))
NavbarActions.displayName = "NavbarActions"

export { Navbar, NavbarBrand, NavbarContent, NavbarItem, NavbarActions }
