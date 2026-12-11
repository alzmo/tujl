import { IssuePage } from "./issue-page";
import { issue096 } from "./issues";
import { issueMetadata } from "./issue-metadata";

export const metadata = issueMetadata(issue096);

export default function Home() {
  return <IssuePage issue={issue096} />;
}
