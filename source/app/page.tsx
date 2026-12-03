import { IssuePage } from "./issue-page";
import { issue088 } from "./issues";
import { issueMetadata } from "./issue-metadata";

export const metadata = issueMetadata(issue088);

export default function Home() {
  return <IssuePage issue={issue088} />;
}
