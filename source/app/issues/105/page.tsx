import { IssuePage } from "../../issue-page";
import { issue105 } from "../../issues";
import { issueMetadata } from "../../issue-metadata";
export const metadata = issueMetadata(issue105);
export default function Issue105Page() { return <IssuePage issue={issue105} />; }
