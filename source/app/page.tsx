import { IssuePage } from "./issue-page";
import { issue115 } from "./issues";
import { issueMetadata } from "./issue-metadata";

export const metadata = issueMetadata(issue115);

export default function Home() {
  return <IssuePage issue={issue115} />;
}
