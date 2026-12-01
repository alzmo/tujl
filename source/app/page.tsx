import { IssuePage } from "./issue-page";
import { issue086 } from "./issues";
import { issueMetadata } from "./issue-metadata";

export const metadata = issueMetadata(issue086);

export default function Home() {
  return <IssuePage issue={issue086} />;
}
