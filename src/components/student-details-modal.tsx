import {
  Avatar,
  Badge,
  Button,
  Group,
  Loader,
  Modal,
  Paper,
  Select,
  Stack,
  Text,
  TextInput,
} from "@mantine/core";
import { useEffect, useRef, useState } from "react";

import type { GetAllStudentsResponse } from "@/pages/students/schema/get-all-students.schema";

import { useGetAllGroups } from "@/pages/groups/query";
import { useDeleteStudentMutation, useUpdateStudentMutation } from "@/pages/students/query";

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

export type Student = GetAllStudentsResponse & {
  groupId: string;
};

type StudentDetailsProps = {
  student: Student | null;
  opened: boolean;
  onClose: () => void;
};

export function StudentDetailsModal({ student, opened, onClose }: StudentDetailsProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editData, setEditData] = useState<Partial<Student> | null>(null);
  const [displayStudent, setDisplayStudent] = useState<Student | null>(student);
  const { data: groups = [] } = useGetAllGroups();
  const { mutate: updateStudent, isPending: isUpdating } = useUpdateStudentMutation();
  const { mutate: deleteStudent, isPending: isDeleting } = useDeleteStudentMutation();
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Sync display student with prop changes
  useEffect(() => {
    // eslint-disable-next-line react-hooks-extra/no-direct-set-state-in-use-effect
    setDisplayStudent(student);
  }, [student]);

  // Reset state when modal closes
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
    if (!displayStudent)
      return;

    const groupId = groups.find(g => g.name === displayStudent.group)?.id ?? "";
    setEditData({
      fullName: displayStudent.fullName,
      email: displayStudent.email,
      phoneNumber: displayStudent.phoneNumber,
      status: displayStudent.status,
      group: displayStudent.group,
      groupId,
    });
    setIsEditing(true);
  };

  const handleCancel = () => {
    setIsEditing(false);
    setEditData(null);
  };

  const getChangedFields = (): Record<string, any> => {
    if (!displayStudent || !editData)
      return {};

    const changed: Record<string, any> = {};

    if (editData.fullName && editData.fullName !== displayStudent.fullName) {
      changed.fullName = editData.fullName;
    }
    if (editData.email && editData.email !== displayStudent.email) {
      changed.email = editData.email;
    }
    if (editData.phoneNumber && editData.phoneNumber !== displayStudent.phoneNumber) {
      changed.phoneNumber = editData.phoneNumber;
    }
    if (editData.status && editData.status !== displayStudent.status) {
      changed.status = editData.status;
    }
    if (editData.groupId && editData.groupId !== displayStudent.groupId) {
      changed.groupId = editData.groupId;
    }
    if (editData.base64 && editData.base64 !== displayStudent.base64) {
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

    if (!displayStudent)
      return;

    updateStudent(
      {
        studentId: displayStudent.id,
        data: changedFields,
      },
      {
        onSuccess: () => {
          const selectedGroup = changedFields.groupId
            ? groups.find(g => g.id === changedFields.groupId)
            : null;

          const updatedStudent: Student = {
            ...displayStudent,
            fullName: changedFields.fullName ?? displayStudent.fullName,
            email: changedFields.email ?? displayStudent.email,
            phoneNumber: changedFields.phoneNumber ?? displayStudent.phoneNumber,
            status: changedFields.status ?? displayStudent.status,
            group: selectedGroup?.name ?? displayStudent.group,
            groupId: changedFields.groupId ?? displayStudent.groupId,
            base64: changedFields.base64 ?? displayStudent.base64,
          };

          setDisplayStudent(updatedStudent);
          setIsEditing(false);
          setEditData(null);
        },
      },
    );
  };

  if (!displayStudent)
    return null;

  const avatarSrc = isEditing ? editData?.base64 || displayStudent.base64 : displayStudent.base64;

  return (
    <Modal
      opened={opened}
      onClose={onClose}
      title="Student Details"
      centered
      radius="md"
      overlayProps={{ backgroundOpacity: 0.5, blur: 3 }}
      size="md"
    >
      <Stack gap="md">
        <Group justify="center">
          <Avatar
            src={avatarSrc}
            alt={displayStudent.imageName || displayStudent.id}
            size={80}
            radius="lg"
            style={isEditing ? { cursor: "pointer" } : undefined}
            onClick={isEditing ? handleAvatarClick : undefined}
          >
            {displayStudent.fullName.charAt(0)}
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
                    label="Email"
                    value={editData?.email || ""}
                    onChange={e => setEditData({ ...editData, email: e.currentTarget.value })}
                  />

                  <TextInput
                    label="Phone Number"
                    value={editData?.phoneNumber || ""}
                    onChange={e => setEditData({ ...editData, phoneNumber: e.currentTarget.value })}
                  />

                  <TextInput
                    label="Status"
                    value={editData?.status || ""}
                    onChange={e => setEditData({ ...editData, status: e.currentTarget.value })}
                  />

                  <Select
                    label="Group"
                    placeholder="Select a group"
                    data={groups.map(group => ({
                      value: group.id,
                      label: group.name,
                    }))}
                    value={(editData as any)?.groupId || null}
                    onChange={(value) => {
                      const selectedGroup = groups?.find(g => g.id === value);
                      setEditData({
                        ...editData,
                        group: selectedGroup?.name || undefined,
                        groupId: value || undefined,
                      });
                    }}
                    searchable
                    clearable
                  />

                  <Group justify="flex-end" mt="md">
                    <Button
                      variant="subtle"
                      color="gray"
                      onClick={handleCancel}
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
                    <div>
                      <Text
                        size="xs"
                        fw={600}
                        c="dimmed"
                        tt="uppercase"
                      >
                        Full Name
                      </Text>
                      <Text fw={500} size="sm">{displayStudent.fullName}</Text>
                    </div>

                    <div>
                      <Text
                        size="xs"
                        fw={600}
                        c="dimmed"
                        tt="uppercase"
                      >
                        Email
                      </Text>
                      <Text size="sm">{displayStudent.email}</Text>
                    </div>

                    <div>
                      <Text
                        size="xs"
                        fw={600}
                        c="dimmed"
                        tt="uppercase"
                      >
                        Phone
                      </Text>
                      <Text size="sm">{displayStudent.phoneNumber}</Text>
                    </div>

                    <div>
                      <Text
                        size="xs"
                        fw={600}
                        c="dimmed"
                        tt="uppercase"
                      >
                        Status
                      </Text>
                      <Badge size="sm" variant="light" color="teal">
                        {displayStudent.status}
                      </Badge>
                    </div>

                    <div>
                      <Text
                        size="xs"
                        fw={600}
                        c="dimmed"
                        tt="uppercase"
                      >
                        Group
                      </Text>
                      <Text size="sm">{displayStudent.group}</Text>
                    </div>

                    <div>
                      <Text
                        size="xs"
                        fw={600}
                        c="dimmed"
                        tt="uppercase"
                      >
                        Attendance
                      </Text>
                      <Text size="sm">
                        {displayStudent.attendancePercentage}
                        %
                      </Text>
                    </div>

                  </Stack>
                </Paper>

                <Group justify="flex-end" mt="md">
                  <Button
                    onClick={() => {
                      if (!displayStudent)
                        return;
                      deleteStudent(displayStudent.id, {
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
