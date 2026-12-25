import { IssuePage } from "../../issue-page";
import { issue109 } from "../../issues";
import { issueMetadata } from "../../issue-metadata";
export const metadata = issueMetadata(issue109);
export default function Issue109Page() { return <IssuePage issue={issue109} />; }
