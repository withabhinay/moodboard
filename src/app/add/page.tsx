"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowLeft, Lightbulb } from "lucide-react";
import { Category } from "@/lib/types";
import { addInspiration } from "../actions/add-inspiration";

const categories: Category[] = [
  "UI Design",
  "Illustration",
  "Typography",
  "Color",
  "Photography",
  "Other",
];

export default function AddInspirationPage() {
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    image: "",
    url: "",
    tags: "",
    category: "" as Category | "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const formDataObj = new FormData(e.currentTarget);
      await addInspiration(formDataObj);
      // Redirect happens in server action
    } catch (error) {
      console.error("Error adding inspiration:", error);
      alert("Failed to add inspiration. Please try again.");
      setIsSubmitting(false);
    }
  };

  return (
    <div className="container py-12">
      <div className="mx-auto max-w-3xl">
        {/* Header */}
        <div className="mb-8">
          <Button variant="ghost" size="sm" asChild className="mb-6">
            <Link href="/">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Home
            </Link>
          </Button>

          <div className="flex items-center gap-3 mb-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
              <Lightbulb className="h-6 w-6 text-primary" />
            </div>
            <div>
              <h1 className="text-3xl font-bold tracking-tight">Add Inspiration</h1>
              <p className="text-muted-foreground">Share something that inspires you</p>
            </div>
          </div>
        </div>

        {/* Form Card */}
        <Card>
          <CardHeader>
            <CardTitle>Inspiration Details</CardTitle>
            <CardDescription>
              Fill out the details below to add a new inspiration item to the board
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Title */}
              <div className="space-y-2">
                <Label htmlFor="title">
                  Title <span className="text-destructive">*</span>
                </Label>
                <Input
                  id="title"
                  name="title"
                  placeholder="e.g., Beautiful gradient button"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  required
                  disabled={isSubmitting}
                />
              </div>

              {/* Description */}
              <div className="space-y-2">
                <Label htmlFor="description">
                  Description <span className="text-destructive">*</span>
                </Label>
                <Textarea
                  id="description"
                  name="description"
                  placeholder="Describe what makes this inspiring and why you're sharing it..."
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  rows={4}
                  required
                  disabled={isSubmitting}
                />
              </div>

              {/* Image URL */}
              <div className="space-y-2">
                <Label htmlFor="image">
                  Image URL <span className="text-destructive">*</span>
                </Label>
                <Input
                  id="image"
                  name="image"
                  type="url"
                  placeholder="https://images.unsplash.com/..."
                  value={formData.image}
                  onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                  required
                  disabled={isSubmitting}
                />
                <p className="text-sm text-muted-foreground">
                  Tip: Use Unsplash for high-quality, free images
                </p>
              </div>

              {/* Link URL (optional) */}
              <div className="space-y-2">
                <Label htmlFor="url">Link URL (optional)</Label>
                <Input
                  id="url"
                  name="url"
                  type="url"
                  placeholder="https://dribbble.com/..."
                  value={formData.url}
                  onChange={(e) => setFormData({ ...formData, url: e.target.value })}
                  disabled={isSubmitting}
                />
                <p className="text-sm text-muted-foreground">
                  Link to the source or related content
                </p>
              </div>

              {/* Tags */}
              <div className="space-y-2">
                <Label htmlFor="tags">
                  Tags <span className="text-destructive">*</span>
                </Label>
                <Input
                  id="tags"
                  name="tags"
                  placeholder="buttons, animations, gradients (comma-separated)"
                  value={formData.tags}
                  onChange={(e) => setFormData({ ...formData, tags: e.target.value })}
                  required
                  disabled={isSubmitting}
                />
                <p className="text-sm text-muted-foreground">
                  Separate tags with commas
                </p>
              </div>

              {/* Category */}
              <div className="space-y-2">
                <Label htmlFor="category">
                  Category <span className="text-destructive">*</span>
                </Label>
                <Select
                  name="category"
                  value={formData.category}
                  onValueChange={(value) => setFormData({ ...formData, category: value as Category })}
                  required
                  disabled={isSubmitting}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select a category" />
                  </SelectTrigger>
                  <SelectContent>
                    {categories.map((category) => (
                      <SelectItem key={category} value={category}>
                        {category}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Submit Button */}
              <div className="flex gap-3 pt-2">
                <Button type="submit" size="lg" className="flex-1" disabled={isSubmitting}>
                  {isSubmitting ? "Adding..." : "Add to Moodboard"}
                </Button>
                <Button type="button" variant="outline" size="lg" asChild disabled={isSubmitting}>
                  <Link href="/">Cancel</Link>
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>

        {/* Help Text */}
        <p className="mt-6 text-center text-sm text-muted-foreground">
          Your inspiration will be added to the moodboard for everyone to see!
        </p>
      </div>
    </div>
  );
}