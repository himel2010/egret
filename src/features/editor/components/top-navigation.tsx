import React from "react"
import { Doc, Id } from "../../../../convex/_generated/dataModel"
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area"
import { useEditor } from "../hooks/use-editor"
import { useFile } from "@/features/projects/hooks/use-files"
import { cn } from "@/lib/utils"
import { Spinner } from "@/components/ui/spinner"
import { FileIcon } from "@react-symbols/icons/utils"
import { XIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useCodeRunner } from "@/features/code-runner/hooks/useCodeRunner"
import { runCode } from "@/features/code-runner/lib/api"
import { Language } from "@/features/code-runner/constants"

const EXT_LANGUAGE: Record<string, Language> = {
  py: "python",
  java: "java",
  c: "c",
}

const Tab = ({
  fileId,
  isFirst,
  projectId,
}: {
  fileId: Id<"files">
  isFirst: boolean
  projectId: Id<"projects">
}) => {
  const file = useFile(fileId)

  const { activeTabId, previewTabId, setActiveTab, openFile, closeTab } =
    useEditor(projectId)

  const isActive = activeTabId === fileId
  const isPreview = previewTabId === fileId
  const fileName = file?.name ?? "Loading..."

  return (
    <div className="">
      <div
        onClick={() => setActiveTab(fileId)}
        onDoubleClick={() => openFile(fileId, { pinned: true })}
        className={cn(
          "flex items-center gap-2 h-[35px] pl-2 pr-1.5 cursor-pointer text-muted-foreground group border-y border-x border-transparent hover:bg-accent/30",
          isActive &&
            "bg-background text-foreground border-x-border -border-b-background -mb-px drop-shadow",
          isFirst && "border-l-transparent!",
        )}
      >
        {file === undefined ? (
          <Spinner className="text-ring" />
        ) : (
          <FileIcon fileName={fileName} autoAssign className="size-4" />
        )}
        <span
          className={cn("text-sm whitespace-nowrap", isPreview && "italic")}
        >
          {fileName}
        </span>
        <button
          onClick={(e) => {
            e.preventDefault()
            e.stopPropagation()
            closeTab(fileId)
          }}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault()
              e.stopPropagation()
              closeTab(fileId)
            }
          }}
          className={cn(
            "p-0.5 rounded-sm hover:bg-white/10 opacity-0 group-hover:opacity-100",
            isActive && "opacity-100",
          )}
        >
          <XIcon className="size-3.5" />
        </button>
      </div>
    </div>
  )
}

const getLanguage = (file: Doc<"files">) => {
  return EXT_LANGUAGE[file.name.split(".").pop() ?? ""]
}

const TopNavigation = ({ projectId }: { projectId: Id<"projects"> }) => {
  const { openTabs, activeTabId, setOutput, output } = useEditor(projectId)
  const file = useFile(activeTabId)

  const handleCodeRun = async () => {
    if (!file?.content) return
    console.log(file.content)
    const language = getLanguage(file)
    if (!language) return
    const data = await runCode(language, file.content)
    if (data.status === "executed") {
      setOutput(data.output)
    } else {
      setOutput(data.error_message)
    }
  }
  return (
    <ScrollArea className="flex-1">
      <nav className="bg-sidebar flex justify-between mr-1 items-center h-[35px] border-b">
        {openTabs.map((fileId, idx) => (
          <Tab
            key={fileId}
            fileId={fileId}
            isFirst={idx === 0}
            projectId={projectId}
          />
        ))}

        {file &&
          (getLanguage(file) === "python" ||
            getLanguage(file) === "c" ||
            getLanguage(file) === "java") && (
            <Button onClick={handleCodeRun}>Run</Button>
          )}
      </nav>
      <ScrollBar orientation="horizontal" />
    </ScrollArea>
  )
}

export default TopNavigation
