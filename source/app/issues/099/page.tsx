import { IssuePage } from "../../issue-page";
import { issue099 } from "../../issues";
import { issueMetadata } from "../../issue-metadata";
export const metadata = issueMetadata(issue099);
export default function Issue099Page() { return <IssuePage issue={issue099} />; }
