import { IssuePage } from "./issue-page";
import { issue104 } from "./issues";
import { issueMetadata } from "./issue-metadata";

export const metadata = issueMetadata(issue104);

export default function Home() {
  return <IssuePage issue={issue104} />;
}
