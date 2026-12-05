import { useState } from "react"
import { ChevronDownIcon } from "lucide-react"
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const OutputPanel = ({ output }: { output: string | null }) => {
  const [open, setOpen] = useState(true)
  const [prevOutput, setPrevOutput] = useState(output)

  // Re-open whenever a new run produces output (state reset during render, no effect).
  if (output !== prevOutput) {
    setPrevOutput(output)
    setOpen(true)
  }

  if (output === null) return null

  return (
    <Collapsible open={open} onOpenChange={setOpen} className="border-t bg-sidebar">
      <CollapsibleTrigger asChild>
        <Button
          variant="ghost"
          size="sm"
          className="w-full justify-between rounded-none h-[30px] text-xs uppercase text-muted-foreground"
        >
          Output
          <ChevronDownIcon className={cn("size-4 transition-transform", !open && "rotate-180")} />
        </Button>
      </CollapsibleTrigger>
      <CollapsibleContent>
        <ScrollArea className="h-48 bg-background">
          <pre className="p-3 text-sm font-mono whitespace-pre-wrap">{output}</pre>
        </ScrollArea>
      </CollapsibleContent>
    </Collapsible>
  )
}

export default OutputPanel
