import { IssuePage } from "./issue-page";
import { issue087 } from "./issues";
import { issueMetadata } from "./issue-metadata";

export const metadata = issueMetadata(issue087);

export default function Home() {
  return <IssuePage issue={issue087} />;
}
