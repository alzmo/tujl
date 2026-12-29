import { IssuePage } from "../../issue-page";
import { issue113 } from "../../issues";
import { issueMetadata } from "../../issue-metadata";
export const metadata = issueMetadata(issue113);
export default function Issue113Page() { return <IssuePage issue={issue113} />; }
