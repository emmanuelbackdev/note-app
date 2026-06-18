"use client"

import { CATEGORIES, DEFAULT_EMOJIS } from "@/constants";
import { Button } from "@/shared/ui/button";
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle } from "@/shared/ui/dialog";
import { Input } from "@/shared/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/shared/ui/select";
import { Switch } from "@/shared/ui/switch";
import { Textarea } from "@/shared/ui/textarea";
import { INote } from "@/types/note";
import clsx from "clsx";
import { useState } from "react";

const AddNoteModal = ({
    showAddNoteModal, setShowAddNoteModal,
    handleAddNote,
    editingNote,
    setEditingNote,
}: {
    showAddNoteModal: boolean;
    setShowAddNoteModal: (open: boolean) => void;
    handleAddNote: (note: INote) => void;
    editingNote: INote | null;
    setEditingNote: (note: INote | null ) => void;
}) => {
    const [formData, setFormData] = useState<INote>( editingNote ? editingNote : {
        icon: "❤️",
        title: "",
        description: "",
        category: "work",
        isComplete: false,
        id: "",
    });

    const dialogTitle = editingNote ? "Edit Note" : "Add Note";
    const dialogBtnTitle = editingNote ? "Update Note" : "Add Note";


    const onOpenChange = () => {
        setShowAddNoteModal(false);
        setEditingNote(null);
    };

    const onChange = ( key: string, value: string | boolean ) => {
        setFormData((prev) => ({ ...prev, [key]: value }));
    };

    const onAddNoteClick = () => {
        handleAddNote(formData)
    };

    const onCancelButtonClick = () => {
        setShowAddNoteModal(false);
        setEditingNote(null);
    }

  return (
  <Dialog open={showAddNoteModal} onOpenChange={onOpenChange}>
    <DialogContent>
        <DialogHeader>
            <DialogTitle>{dialogTitle}</DialogTitle>
        </DialogHeader>
        <div className="flex flex-col gap-6 mt-2">
            <div className="flex flex-col gap-1">
                <label className="font-medium text-sm"> 
                    Icon <span className="text-destructive">*</span>
                </label>
                <div className="flex flex-wrap gap-2">
                    {DEFAULT_EMOJIS.map((emoji, index) => (
                        <button
                        key={index}
                        className={clsx("cursor-pointer text-2xl p-2 rounded-lg",
                            formData.icon === emoji ? "bg-cornflower-blue/10 ring-2 ring-cornflower-blue" : "hover:bg-athens-gray",
                        )}
                        onClick={() => onChange("icon", emoji)}>
                            {emoji}
                        </button>
                    ))}
                </div>
            </div>

            <div className="flex flex-col gap-1">
                <label className="font-medium text-sm">
                    Title <span className="text-destructive">*</span>
                </label>
                <Input
                className="bg-alabaster"
                placeholder="Note title..."
                value={formData.title}
                onChange={(e) => onChange("title", e.target.value)}
                />
            </div>
            <div className="flex flex-col gap-1">
                <label className="font-medium text-sm">
                    Description <span className="text-destructive">*</span>
                </label>
                <Textarea
                className="bg-alabaster resize-none min-h-24"
                placeholder="Add a description..."
                value={formData.description}
                onChange={(e) => onChange("description", e.target.value)}
                />
            </div>

            <div className="flex flex-col gap-1">
                <label className="font-medium text-sm"> 
                    Category <span className="text-destructive">*</span>
                </label>
                <Select>
                    <SelectTrigger className="bg-alabaster w-full cursor-pointer">
                        <SelectValue/>
                    </SelectTrigger>
                    <SelectContent position="popper">
                        {CATEGORIES.map((category) => (
                            <SelectItem
                            key={category.value}
                            value={category.value}
                            className="cursor-pointer">
                                <span className="flex items-center gap-2">
                                 <span className={`h-2 w-2 rounded-full ${category.color}`}
                                 />
                                {category.label}
                                 </span>
                            </SelectItem>
                        ))}
                    </SelectContent>
                </Select>
            </div>
            <div className="flex justify-between">
                <label className="font-medium text-sm"> 
                    Mark as complete <span className="text-destructive">*</span>
                </label>
                <Switch
                checked={formData.isComplete}
                onCheckedChange={(value) => onChange("iscomplete", value)}
                className="cursor-pointer"
                />
            </div>
        </div>

        <DialogFooter className="mt-8">
            <Button
            className="cursor-pointer bg-transparent text-black border border-athens-gray"
            onClick={onCancelButtonClick}>
                Cancel
            </Button>
            <Button
            className="cursor-pointer bg-cornflower-blue text-white"
            onClick={onAddNoteClick}>
                {dialogBtnTitle}
            </Button>
        </DialogFooter>
    </DialogContent>
  </Dialog>
  );
};

export default AddNoteModal