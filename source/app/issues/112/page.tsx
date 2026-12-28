import { IssuePage } from "../../issue-page";
import { issue112 } from "../../issues";
import { issueMetadata } from "../../issue-metadata";
export const metadata = issueMetadata(issue112);
export default function Issue112Page() { return <IssuePage issue={issue112} />; }
