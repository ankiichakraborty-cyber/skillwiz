import type { ReactNode } from "react";

/**
 * Use this for every blue link / "View Report" button that should download
 * a dummy file. The `download` attribute makes the browser save the file
 * instead of navigating away.
 *
 * <DownloadLink>Download brochure</DownloadLink>
 * <DownloadLink className="btn-primary">View Report</DownloadLink>
 */
export default function DownloadLink({
  children,
  href = "/downloads/skillkwiz-sample-report.pdf",
  fileName = "SkillKwiz-Sample-Report.pdf",
  className = "text-[#00418d] underline hover:text-[#042578]",
}: {
  children: ReactNode;
  href?: string;
  fileName?: string;
  className?: string;
}) {
  return (
    <a href={href} download={fileName} className={className}>
      {children}
    </a>
  );
}
