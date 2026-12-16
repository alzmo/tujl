import { IssuePage } from "../../issue-page";
import { issue100 } from "../../issues";
import { issueMetadata } from "../../issue-metadata";
export const metadata = issueMetadata(issue100);
export default function Issue100Page() { return <IssuePage issue={issue100} />; }
