"use client"

import * as React from "react"
import { useRouter } from "next/navigation"
import { type DialogProps } from "@radix-ui/react-dialog"
import { Laptop, Moon, Sun, Search, Sparkles, FileText, Wand2 } from "lucide-react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import {
    CommandDialog,
    CommandEmpty,
    CommandGroup,
    CommandInput,
    CommandItem,
    CommandList,
    CommandSeparator,
} from "@/components/ui/command"
import { useAllTools } from "@/hooks/use-tools"
import { getToolIcon } from "@/components/icons/tool-icons"
import { ToolData } from "@/lib/tool-types"

export function CommandMenu({ ...props }: DialogProps) {
    const router = useRouter()
    const [open, setOpen] = React.useState(false)
    const { tools } = useAllTools()
    const triggerRef = React.useRef<HTMLButtonElement>(null)
    // Whatever had focus when the palette opened (the search button, or the
    // page element the Cmd/Ctrl+K shortcut was pressed from).
    const openerRef = React.useRef<HTMLElement | null>(null)

    const openPalette = React.useCallback(() => {
        const active = document.activeElement
        openerRef.current =
            active instanceof HTMLElement && active !== document.body ? active : triggerRef.current
        setOpen(true)
    }, [])

    React.useEffect(() => {
        const down = (e: KeyboardEvent) => {
            if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
                e.preventDefault()
                setOpen((isOpen) => {
                    if (!isOpen) {
                        const active = document.activeElement
                        openerRef.current =
                            active instanceof HTMLElement && active !== document.body
                                ? active
                                : triggerRef.current
                    }
                    return !isOpen
                })
            }
        }

        document.addEventListener("keydown", down)
        return () => document.removeEventListener("keydown", down)
    }, [])

    const runCommand = React.useCallback((command: () => unknown) => {
        setOpen(false)
        command()
    }, [])

    return (
        <>
            <Button
                ref={triggerRef}
                variant="ghost"
                size="sm"
                className={cn(
                    "relative h-10 w-10 p-0 md:h-9 md:w-9 xl:h-10 xl:w-60 xl:justify-start xl:px-3 xl:py-2 text-muted-foreground hover:bg-foreground/5 hover:text-foreground md:flex",
                )}
                onClick={openPalette}
                aria-label="Search tools (Cmd+K)"
                {...props}
            >
                <Search aria-hidden="true" className="h-4 w-4 xl:mr-2" />
                <span className="hidden xl:inline-flex">Search tools...</span>
                <kbd className="pointer-events-none absolute right-1.5 top-1.5 hidden h-7 select-none items-center gap-1 rounded-none bg-secondary px-2 text-caption font-medium text-foreground opacity-100 xl:flex">
                    <span>⌘</span>K
                </kbd>
            </Button>
            <CommandDialog
                open={open}
                onOpenChange={setOpen}
                onCloseAutoFocus={(event) => {
                    // Escape, overlay click and item selection all land here:
                    // always hand focus back to the element that opened the palette.
                    event.preventDefault()
                    const opener = openerRef.current
                    ;(opener?.isConnected ? opener : triggerRef.current)?.focus()
                }}
            >
                <CommandInput placeholder="Type a command or search..." />
                <CommandList>
                    <CommandEmpty>No results found.</CommandEmpty>
                    <CommandGroup heading="General">
                        <CommandItem
                            onSelect={() => {
                                runCommand(() => router.push("/"))
                            }}
                        >
                            <Laptop className="mr-2 h-4 w-4" />
                            <span>Go to Homepage</span>
                        </CommandItem>
                        <CommandItem
                            onSelect={() => {
                                runCommand(() => router.push("/tools"))
                            }}
                        >
                            <Sparkles className="mr-2 h-4 w-4" />
                            <span>Browse all tools</span>
                        </CommandItem>
                        <CommandItem
                            onSelect={() => {
                                runCommand(() => router.push("/blog"))
                            }}
                        >
                            <FileText className="mr-2 h-4 w-4" />
                            <span>Read Lab Blog</span>
                        </CommandItem>
                        <CommandItem
                            onSelect={() => {
                                runCommand(() => router.push("/build"))
                            }}
                        >
                            <Wand2 className="mr-2 h-4 w-4" />
                            <span>Find Your Stack</span>
                        </CommandItem>
                    </CommandGroup>
                    <CommandSeparator />
                    <CommandGroup heading="Tools">
                        {tools.map((tool: ToolData) => (
                            <CommandItem
                                key={tool.slug}
                                value={tool.title}
                                onSelect={() => {
                                    runCommand(() => router.push(`/tool/${tool.slug}`))
                                }}
                            >
                                <div className="mr-2 flex h-4 w-4 items-center justify-center rounded-sm border border-foreground/10 bg-foreground/5">
                                    {(() => {
                                        const Icon = getToolIcon(tool.slug)
                                        return <Icon className="h-3 w-3" />
                                    })()}
                                </div>
                                <span>{tool.title}</span>
                            </CommandItem>
                        ))}
                    </CommandGroup>
                </CommandList>
            </CommandDialog>
        </>
    )
}
