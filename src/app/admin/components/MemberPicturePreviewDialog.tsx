import Image from "next/image";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { User, ExternalLink } from "lucide-react";

interface MemberPicturePreviewDialogProps {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  memberName: string;
  memberId: string;
  profilePic: string;
}

export function MemberPicturePreviewDialog({
  isOpen,
  onOpenChange,
  memberName,
  memberId,
  profilePic,
}: MemberPicturePreviewDialogProps) {
  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md sm:max-w-lg p-4 sm:p-5 border-border bg-background z-[60] overflow-hidden">
        <DialogHeader className="border-b border-border pb-3">
          <DialogTitle className="font-heading font-bold text-base text-secondary flex items-center gap-2">
            <User className="h-4 w-4 text-primary" />
            <span>{memberName}</span>
            <span className="text-xs text-muted-foreground font-mono font-normal">({memberId})</span>
          </DialogTitle>
        </DialogHeader>

        <div className="flex flex-col items-center justify-center pt-2 pb-1 gap-3">
          <div className="relative w-full max-h-[65vh] rounded-xl overflow-hidden bg-muted/30 border border-border flex items-center justify-center p-1">
            <Image
              src={profilePic}
              alt={memberName}
              width={480}
              height={480}
              sizes="(max-width: 640px) 100vw, 480px"
              unoptimized={Boolean(profilePic.startsWith("data:"))}
              className="w-full h-auto max-h-[62vh] object-contain rounded-lg shadow-sm"
            />
          </div>

          <div className="flex items-center justify-between w-full pt-1 text-xs">
            <span className="text-muted-foreground">সদস্যের ছবি</span>
            <a
              href={profilePic}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-primary hover:text-primary-dark font-semibold hover:underline"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              <span>আসল ছবি দেখুন</span>
            </a>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
