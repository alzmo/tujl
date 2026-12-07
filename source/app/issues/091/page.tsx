import { IssuePage } from "../../issue-page";
import { issue091 } from "../../issues";
import { issueMetadata } from "../../issue-metadata";
export const metadata = issueMetadata(issue091);
export default function Issue091Page() { return <IssuePage issue={issue091} />; }
