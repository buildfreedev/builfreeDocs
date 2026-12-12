// Shows ONE product. It takes the first entry of your collection, so you don't have to copy any id.
import { BuildFree } from "buildfree";

const buildfree = new BuildFree({ apiKey: process.env.BUILDFREE_API_KEY });
const projectSlug = process.env.BUILDFREE_PROJECT;
const collectionSlug = "products"; // CHANGE ME if your collection has another name

// First, find a recordId
const list = await buildfree.getRecords({ projectSlug, collectionSlug });
const recordId = list.data[0]?.recordId;

if (!recordId) {
  console.log("Your products collection has no entries yet. Add one in BuildFree and publish the collection.");
  process.exit(0);
}

// Then ask for that one entry
const one = await buildfree.getRecord({ projectSlug, collectionSlug, recordId });
const record = one.data ?? one;

console.log(`Asked for recordId: ${recordId}\n`);
console.log(`Name:  ${record.data?.name}`);
console.log(`Price: ₹${record.data?.price}\n`);
console.log("Full answer from BuildFree:");
console.log(JSON.stringify(one, null, 2));
