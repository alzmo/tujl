import { IssuePage } from "../../issue-page";
import { issue098 } from "../../issues";
import { issueMetadata } from "../../issue-metadata";
export const metadata = issueMetadata(issue098);
export default function Issue098Page() { return <IssuePage issue={issue098} />; }
