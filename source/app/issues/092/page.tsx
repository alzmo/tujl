import { IssuePage } from "../../issue-page";
import { issue092 } from "../../issues";
import { issueMetadata } from "../../issue-metadata";
export const metadata = issueMetadata(issue092);
export default function Issue092Page() { return <IssuePage issue={issue092} />; }
