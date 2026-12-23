import { IssuePage } from "./issue-page";
import { issue108 } from "./issues";
import { issueMetadata } from "./issue-metadata";

export const metadata = issueMetadata(issue108);

export default function Home() {
  return <IssuePage issue={issue108} />;
}
