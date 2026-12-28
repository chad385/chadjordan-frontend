import { RESUME_PDF_HREF } from '@/lib/site';

type ResumeLinkProps = {
  className?: string;
};

export default function ResumeLink({ className }: ResumeLinkProps) {
  return (
    <a className={className} href={RESUME_PDF_HREF} target="_blank" rel="noreferrer">
      Résumé ↗
    </a>
  );
}
