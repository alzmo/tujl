import { IssuePage } from "./issue-page";
import { issue103 } from "./issues";
import { issueMetadata } from "./issue-metadata";

export const metadata = issueMetadata(issue103);

export default function Home() {
  return <IssuePage issue={issue103} />;
}
