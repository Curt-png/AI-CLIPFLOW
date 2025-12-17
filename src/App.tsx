import React, { useState } from "react";
import { OverlayLayout } from "./components/templates/OverlayLayout";
import { SidebarNav } from "./components/organisms/Nav/SidebarNav";
import { VirtualClipList } from "./components/organisms/List/VirtualClipList";
import { CommandHeader } from "./components/organisms/Header/CommandHeader";
import { ImageLightbox } from "./components/organisms/Modal/ImageLightbox";
import type { Clip, Folder } from "@/types";

const mockFolders: Folder[] = [
  { id: "all", name: "Tous", count: 24 },
  { id: "work", name: "Work", count: 8, icon: "💼" },
  { id: "ideas", name: "Ideas", count: 3, icon: "💡" },
];

const mockClips: Clip[] = [
  {
    id: "1",
    content: "console.log('Hello World');",
    type: "code",
    sourceApp: "VSCode",
    timestamp: Date.now() - 10000,
    isPinned: false,
    tags: ["snippet"]
  },
  {
    id: "2",
    content: "https://www.example.com",
    type: "text",
    sourceApp: "Chrome",
    timestamp: Date.now() - 40000,
    isPinned: true,
    tags: ["link"]
  },
  {
    id: "3",
    content: "",
    type: "image",
    sourceApp: "Photos",
    timestamp: Date.now() - 120000,
    isPinned: false,
    tags: ["image"]
  }
];

export default function App() {
  // States for demo
  const [activeFolderId, setActiveFolderId] = useState("all");
  const [selectedClipId, setSelectedClipId] = useState<string | null>(null);
  const [searchValue, setSearchValue] = useState("");
  const [imageLightbox, setImageLightbox] = useState<{ open: boolean; src: string }>({ open: false, src: "" });

  // Mock filter by folder (demo only)
  const filteredClips = mockClips.filter(
    c =>
      activeFolderId === "all" ||
      (activeFolderId === "work" && c.tags.includes("snippet")) ||
      (activeFolderId === "ideas" && c.tags.includes("link"))
  );

  // Fake handlers
  const handleCopy = (id: string) => alert("Copy: " + id);
  const handlePin = (id: string) => alert("Pin: " + id);
  const handleDelete = (id: string) => alert("Delete: " + id);

  // Prepare for organism expected props
  const clipItems = filteredClips.map(clip => ({
    ...clip,
    timestamp: new Date(clip.timestamp).toLocaleTimeString(),
    onCopy: () => handleCopy(clip.id),
    onPin: () => handlePin(clip.id),
    onDelete: () => handleDelete(clip.id),
}));

  return (
    <OverlayLayout
      sidebar={
        <SidebarNav
          folders={mockFolders}
          activeFolderId={activeFolderId}
          onFolderSelect={setActiveFolderId}
          onSettingsClick={() => alert("Settings")}
        />
      }
      clipList={
        <VirtualClipList
          clips={clipItems}
          onSelect={id => setSelectedClipId(id)}
        />
      }
      commandBar={
        <CommandHeader
          filters={
            activeFolderId !== "all"
              ? [
                  {
                    label: mockFolders.find(f => f.id === activeFolderId)?.name || "",
                    type: "text" as "text"
                  }
                ]
              : []
          }
          searchValue={searchValue}
          onSearchChange={setSearchValue}
          mode="SEARCH"
          isLoading={false}
        />
      }
      modals={
        <ImageLightbox
          isOpen={imageLightbox.open}
          imageSrc={imageLightbox.src}
          onClose={() => setImageLightbox({ open: false, src: "" })}
        />
      }
    />
  );
}
