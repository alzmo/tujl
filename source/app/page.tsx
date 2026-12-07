import { IssuePage } from "./issue-page";
import { issue092 } from "./issues";
import { issueMetadata } from "./issue-metadata";

export const metadata = issueMetadata(issue092);

export default function Home() {
  return <IssuePage issue={issue092} />;
}
