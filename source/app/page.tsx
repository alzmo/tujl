import { IssuePage } from "./issue-page";
import { issue118 } from "./issues";
import { issueMetadata } from "./issue-metadata";

export const metadata = issueMetadata(issue118);

export default function Home() {
  return <IssuePage issue={issue118} />;
}
