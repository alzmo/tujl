import { IssuePage } from "./issue-page";
import { issue114 } from "./issues";
import { issueMetadata } from "./issue-metadata";

export const metadata = issueMetadata(issue114);

export default function Home() {
  return <IssuePage issue={issue114} />;
}
