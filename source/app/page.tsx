import { IssuePage } from "./issue-page";
import { issue110 } from "./issues";
import { issueMetadata } from "./issue-metadata";

export const metadata = issueMetadata(issue110);

export default function Home() {
  return <IssuePage issue={issue110} />;
}
