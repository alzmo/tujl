import { IssuePage } from "../../issue-page";
import { issue101 } from "../../issues";
import { issueMetadata } from "../../issue-metadata";
export const metadata = issueMetadata(issue101);
export default function Issue101Page() { return <IssuePage issue={issue101} />; }
