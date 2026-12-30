import { useState } from "react";
import { Megaphone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ReleaseNotesDialog } from "@/components/release-notes/ReleaseNotesDialog";

export function ReleaseNotesButton() {
  const [releaseNotesAreOpen, setReleaseNotesAreOpen] = useState<boolean>(false);
  return (
    <>
      <Button variant="secondary" onClick={() => setReleaseNotesAreOpen(true)}>
        <Megaphone />
        <span className="hidden sm:inline">What's New?</span>
      </Button>
      {releaseNotesAreOpen && <ReleaseNotesDialog onClose={() => setReleaseNotesAreOpen(false)} />}
    </>
  );
}
