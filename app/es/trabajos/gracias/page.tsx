import { jobsEs } from "@/content/jobs";
import { JobsThanksPage, jobsThanksMetadata } from "@/components/JobsPage";

export const metadata = jobsThanksMetadata(jobsEs);

export default function Page() {
  return <JobsThanksPage copy={jobsEs} />;
}
