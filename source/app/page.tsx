import { IssuePage } from "./issue-page";
import { issue109 } from "./issues";
import { issueMetadata } from "./issue-metadata";

export const metadata = issueMetadata(issue109);

export default function Home() {
  return <IssuePage issue={issue109} />;
}
