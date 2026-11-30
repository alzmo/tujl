import { IssuePage } from "./issue-page";
import { issue085 } from "./issues";
import { issueMetadata } from "./issue-metadata";

export const metadata = issueMetadata(issue085);

export default function Home() {
  return <IssuePage issue={issue085} />;
}
