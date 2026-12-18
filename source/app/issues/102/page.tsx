import { IssuePage } from "../../issue-page";
import { issue102 } from "../../issues";
import { issueMetadata } from "../../issue-metadata";
export const metadata = issueMetadata(issue102);
export default function Issue102Page() { return <IssuePage issue={issue102} />; }
