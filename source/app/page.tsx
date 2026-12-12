import { IssuePage } from "./issue-page";
import { issue097 } from "./issues";
import { issueMetadata } from "./issue-metadata";

export const metadata = issueMetadata(issue097);

export default function Home() {
  return <IssuePage issue={issue097} />;
}
