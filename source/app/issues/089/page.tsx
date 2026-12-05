import { IssuePage } from "../../issue-page";
import { issue089 } from "../../issues";
import { issueMetadata } from "../../issue-metadata";
export const metadata = issueMetadata(issue089);
export default function Issue089Page() { return <IssuePage issue={issue089} />; }
