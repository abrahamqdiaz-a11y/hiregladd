import { jobsEs } from "@/content/jobs";
import { JobsPage, jobsMetadata } from "@/components/JobsPage";

export const metadata = jobsMetadata(jobsEs);

export default function Page() {
  return <JobsPage copy={jobsEs} />;
}
