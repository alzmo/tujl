import { IssuePage } from "../../issue-page";
import { issue111 } from "../../issues";
import { issueMetadata } from "../../issue-metadata";
export const metadata = issueMetadata(issue111);
export default function Issue111Page() { return <IssuePage issue={issue111} />; }
