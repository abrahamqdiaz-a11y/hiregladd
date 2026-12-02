import { jobsEn } from "@/content/jobs";
import { JobsPage, jobsMetadata } from "@/components/JobsPage";

export const metadata = jobsMetadata(jobsEn);

export default function Page() {
  return <JobsPage copy={jobsEn} />;
}
