import versionData from "@/version.json";
import { ReleaseNotesButton } from "@/components/release-notes/ReleaseNotesButton";

const VERSION = `v1.0.${versionData.version}`;

export function Footer() {
  return (
    <footer className="flex min-h-12.5 w-full items-center bg-primary">
      <div className="mx-1 sm:min-w-35">
        <ReleaseNotesButton />
      </div>
      <p className="ml-auto pr-2 text-base leading-none text-primary-foreground">{VERSION}</p>
    </footer>
  );
}
