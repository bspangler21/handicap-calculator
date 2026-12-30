import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import releaseNotes from "@/content/release-notes.md?raw";
import { ReleaseNotesContent } from "./ReleaseNotesContent";

interface ReleaseNotesDialogProps {
  onClose: () => void;
}

export function ReleaseNotesDialog({ onClose }: ReleaseNotesDialogProps) {
  return (
    <Dialog
      open
      onOpenChange={(isOpen) => {
        if (!isOpen) {
          onClose();
        }
      }}
    >
      <DialogContent className="flex h-[85dvh] max-h-192 flex-col overflow-hidden sm:max-w-2xl">
        <DialogTitle className="text-2xl font-bold">What's New?</DialogTitle>
        <div className="overflow-y-auto">
          <ReleaseNotesContent content={releaseNotes} />
        </div>
      </DialogContent>
    </Dialog>
  );
}
