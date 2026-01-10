import { Avatar, Badge, Button, Group, Loader, Modal, Paper, Select, Stack, Text, TextInput } from "@mantine/core";
import { useEffect, useRef, useState } from "react";

import type { GetAllInstructorsResponse } from "@/pages/instructors/schema/get-all-instructors.schema";

import { useGetAllGroups } from "@/pages/groups/query";
import { useDeleteInstructorMutation, useUpdateInstructorMutation } from "@/pages/instructors/query";

// Image resizing utility
async function resizeImage(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const img = new Image();

    img.onerror = () => reject(new Error("Failed to load image"));
    img.onload = async () => {
      try {
        const maxWidth = Math.min(500, img.width);
        const resizedImg = await createImageBitmap(img, { resizeWidth: maxWidth });

        const canvas = new OffscreenCanvas(resizedImg.width, resizedImg.height);
        canvas.getContext("bitmaprenderer")?.transferFromImageBitmap(resizedImg);
        const blob = await canvas.convertToBlob({ type: "image/webp", quality: 0.8 });

        const reader = new FileReader();
        reader.onloadend = () => resolve(reader.result as string);
        reader.readAsDataURL(blob);
        reader.onerror = () => reject(new Error("Failed to read file"));
      }
      catch (error) {
        reject(error);
      }
      finally {
        URL.revokeObjectURL(url);
      }
    };
    img.src = url;
  });
}

// Field display component
function FieldDisplay({ label, value, badge = false, color = "indigo" }: {
  label: string;
  value: string;
  badge?: boolean;
  color?: string;
}) {
  return (
    <div>
      <Text
        size="xs"
        fw={600}
        c="dimmed"
        tt="uppercase"
      >
        {label}
      </Text>
      {badge
        ? (
            <Badge size="sm" variant="light" color={color}>
              {value}
            </Badge>
          )
        : (
            <Text size="sm">{value}</Text>
          )}
    </div>
  );
}

type EditDataState = {
  groupId?: string;
} & Partial<GetAllInstructorsResponse>;

type InstructorDetailsModalProps = {
  opened: boolean;
  onClose: () => void;
  instructor: GetAllInstructorsResponse | null;
};

function InstructorDetailsModal({ opened, onClose, instructor }: InstructorDetailsModalProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editData, setEditData] = useState<EditDataState | null>(null);
  const [displayInstructor, setDisplayInstructor] = useState<GetAllInstructorsResponse | null>(instructor);
  const { data: groups = [] } = useGetAllGroups();
  const { mutate: updateInstructor, isPending: isUpdating } = useUpdateInstructorMutation();
  const { mutate: deleteInstructor, isPending: isDeleting } = useDeleteInstructorMutation();
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Sync display instructor with prop changes
  useEffect(() => {
    // eslint-disable-next-line react-hooks-extra/no-direct-set-state-in-use-effect
    setDisplayInstructor(instructor);
  }, [instructor]);

  // Reset editing state when modal closes
  useEffect(() => {
    if (!opened) {
      // eslint-disable-next-line react-hooks-extra/no-direct-set-state-in-use-effect
      setIsEditing(false);
      // eslint-disable-next-line react-hooks-extra/no-direct-set-state-in-use-effect
      setEditData(null);
    }
  }, [opened]);

  const handleAvatarClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.currentTarget.files?.[0];
    if (file) {
      try {
        const base64 = await resizeImage(file);
        setEditData({ ...editData, base64 });
      }
      catch (error) {
        console.error("Failed to resize image:", error);
      }
    }
  };

  const handleEdit = () => {
    if (!displayInstructor)
      return;

    const groupId = groups.find(g => g.name === displayInstructor.group)?.id ?? "";
    setEditData({
      fullName: displayInstructor.fullName,
      position: displayInstructor.position,
      description: displayInstructor.description,
      phoneNumber: displayInstructor.phoneNumber,
      group: displayInstructor.group,
      groupId,
    });
    setIsEditing(true);
  };

  const getChangedFields = (): Record<string, any> => {
    if (!displayInstructor || !editData)
      return {};

    const changed: Record<string, any> = {};

    if (editData.fullName && editData.fullName !== displayInstructor.fullName) {
      changed.fullName = editData.fullName;
    }
    if (editData.position && editData.position !== displayInstructor.position) {
      changed.position = editData.position;
    }
    if (editData.description && editData.description !== displayInstructor.description) {
      changed.description = editData.description;
    }
    if (editData.phoneNumber && editData.phoneNumber !== displayInstructor.phoneNumber) {
      changed.phoneNumber = editData.phoneNumber;
    }
    if (editData.groupId && editData.groupId !== displayInstructor.group) {
      changed.groupId = editData.groupId;
    }
    if (editData.base64 && editData.base64 !== displayInstructor.base64) {
      changed.base64 = editData.base64;
    }

    return changed;
  };

  const handleSave = () => {
    const changedFields = getChangedFields();

    if (Object.keys(changedFields).length === 0) {
      setIsEditing(false);
      setEditData(null);
      return;
    }

    if (!displayInstructor)
      return;

    updateInstructor(
      {
        instructorId: displayInstructor.id,
        data: changedFields,
      },
      {
        onSuccess: () => {
          const selectedGroup = changedFields.groupId
            ? groups.find(g => g.id === changedFields.groupId)
            : null;

          const updatedInstructor: GetAllInstructorsResponse = {
            ...displayInstructor,
            fullName: changedFields.fullName ?? displayInstructor.fullName,
            position: changedFields.position ?? displayInstructor.position,
            description: changedFields.description ?? displayInstructor.description,
            phoneNumber: changedFields.phoneNumber ?? displayInstructor.phoneNumber,
            group: selectedGroup?.name ?? displayInstructor.group,
            base64: changedFields.base64 ?? displayInstructor.base64,
          };

          setDisplayInstructor(updatedInstructor);
          setIsEditing(false);
          setEditData(null);
        },
      },
    );
  };

  const groupOptions = groups.map(group => ({
    value: group.id,
    label: group.name,
  }));

  if (!displayInstructor)
    return null;

  const avatarSrc = isEditing ? editData?.base64 || displayInstructor.base64 : displayInstructor.base64;

  return (
    <Modal
      opened={opened}
      onClose={onClose}
      title="Instructor Details"
      centered
      radius="md"
      overlayProps={{ backgroundOpacity: 0.5, blur: 3 }}
      size="md"
    >
      <Stack gap="md">
        <Group justify="center">
          <Avatar
            src={avatarSrc}
            alt={displayInstructor.imageName || displayInstructor.id}
            size={80}
            radius="lg"
            style={isEditing ? { cursor: "pointer" } : undefined}
            onClick={isEditing ? handleAvatarClick : undefined}
          >
            {displayInstructor.fullName.charAt(0)}
          </Avatar>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            style={{ display: "none" }}
            onChange={handleFileChange}
          />
        </Group>

        {isEditing
          ? (
              <Paper
                withBorder
                radius="md"
                p="md"
                bg="gray.0"
              >
                <Stack gap="sm">
                  <TextInput
                    label="Full Name"
                    value={editData?.fullName || ""}
                    onChange={e => setEditData({ ...editData, fullName: e.currentTarget.value })}
                  />

                  <TextInput
                    label="Position"
                    value={editData?.position || ""}
                    onChange={e => setEditData({ ...editData, position: e.currentTarget.value })}
                  />

                  <TextInput
                    label="Description"
                    value={editData?.description || ""}
                    onChange={e => setEditData({ ...editData, description: e.currentTarget.value })}
                  />

                  <TextInput
                    label="Phone Number"
                    value={editData?.phoneNumber || ""}
                    onChange={e => setEditData({ ...editData, phoneNumber: e.currentTarget.value })}
                  />

                  <Select
                    label="Assign Group"
                    placeholder="Select a group"
                    data={groupOptions}
                    value={editData?.groupId || null}
                    onChange={(value) => {
                      const selectedGroup = groups.find(g => g.id === value);
                      setEditData({
                        ...editData,
                        group: selectedGroup?.name,
                        groupId: value || "",
                      });
                    }}
                    searchable
                    clearable
                  />

                  <Group justify="flex-end" mt="md">
                    <Button
                      variant="subtle"
                      color="gray"
                      onClick={() => {
                        setIsEditing(false);
                        setEditData(null);
                      }}
                      disabled={isUpdating}
                    >
                      Cancel
                    </Button>
                    <Button onClick={handleSave} disabled={isUpdating}>
                      {isUpdating ? <Loader size="sm" color="gray.0" /> : "Save"}
                    </Button>
                  </Group>
                </Stack>
              </Paper>
            )
          : (
              <>
                <Paper
                  withBorder
                  radius="md"
                  p="md"
                  bg="gray.0"
                >
                  <Stack gap="sm">
                    <FieldDisplay label="Full Name" value={displayInstructor.fullName} />
                    <FieldDisplay
                      label="Position"
                      value={displayInstructor.position}
                      badge
                      color="indigo"
                    />
                    <FieldDisplay label="Description" value={displayInstructor.description} />
                    <FieldDisplay label="Phone Number" value={displayInstructor.phoneNumber} />
                    <FieldDisplay
                      label="Group"
                      value={displayInstructor.group || "Not Assigned"}
                    />
                  </Stack>
                </Paper>

                <Group justify="flex-end" mt="md">
                  <Button
                    onClick={() => {
                      if (!displayInstructor)
                        return;
                      deleteInstructor(displayInstructor.id, {
                        onSuccess: () => {
                          onClose();
                        },
                      });
                    }}
                    variant="light"
                    color="red"
                    disabled={isDeleting}
                  >
                    {isDeleting ? <Loader size="sm" /> : "Delete"}
                  </Button>
                  <Button onClick={handleEdit} variant="light">
                    Edit Details
                  </Button>
                </Group>
              </>
            )}
      </Stack>
    </Modal>
  );
}

export default InstructorDetailsModal;
