import { IssuePage } from "./issue-page";
import { issue093 } from "./issues";
import { issueMetadata } from "./issue-metadata";

export const metadata = issueMetadata(issue093);

export default function Home() {
  return <IssuePage issue={issue093} />;
}
