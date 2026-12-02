import { jobsEn } from "@/content/jobs";
import { JobsThanksPage, jobsThanksMetadata } from "@/components/JobsPage";

export const metadata = jobsThanksMetadata(jobsEn);

export default function Page() {
  return <JobsThanksPage copy={jobsEn} />;
}
