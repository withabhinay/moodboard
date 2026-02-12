"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import fs from "fs/promises";
import path from "path";
import { InspirationItem } from "@/lib/types";

export async function addInspiration(formData: FormData) {
  // Extract form data
  const title = formData.get("title") as string;
  const description = formData.get("description") as string;
  const image = formData.get("image") as string;
  const url = formData.get("url") as string;
  const tagsString = formData.get("tags") as string;
  const category = formData.get("category") as string;

  // Validate required fields
  if (!title || !description || !image || !tagsString || !category) {
    throw new Error("Missing required fields");
  }

  // Parse tags from comma-separated string
  const tags = tagsString
    .split(",")
    .map((tag) => tag.trim())
    .filter((tag) => tag.length > 0);

  // Read current inspiration data
  const filePath = path.join(process.cwd(), "src/data/inspiration.json");
  const fileContent = await fs.readFile(filePath, "utf-8");
  const inspirationData: InspirationItem[] = JSON.parse(fileContent);

  // Generate new ID (simple increment from max existing ID)
  const maxId = inspirationData.reduce((max, item) => {
    const itemId = parseInt(item.id, 10);
    return itemId > max ? itemId : max;
  }, 0);
  const newId = (maxId + 1).toString();

  // Create new inspiration item
  const newItem: InspirationItem = {
    id: newId,
    title,
    description,
    image,
    url: url || "",
    tags,
    category: category as InspirationItem["category"],
    dateAdded: new Date().toISOString().split("T")[0], // YYYY-MM-DD format
    addedBy: "Community", // You can enhance this to use actual user info
  };

  // Add new item to the beginning of the array
  inspirationData.unshift(newItem);

  // Write back to file with proper formatting
  await fs.writeFile(filePath, JSON.stringify(inspirationData, null, 2), "utf-8");

  // Revalidate the home page to show new data
  revalidatePath("/");

  // Redirect to home page
  redirect("/");
}