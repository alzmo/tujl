import { IssuePage } from "./issue-page";
import { issue107 } from "./issues";
import { issueMetadata } from "./issue-metadata";

export const metadata = issueMetadata(issue107);

export default function Home() {
  return <IssuePage issue={issue107} />;
}
