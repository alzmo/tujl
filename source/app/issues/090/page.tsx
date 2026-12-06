import { IssuePage } from "../../issue-page";
import { issue090 } from "../../issues";
import { issueMetadata } from "../../issue-metadata";
export const metadata = issueMetadata(issue090);
export default function Issue090Page() { return <IssuePage issue={issue090} />; }
