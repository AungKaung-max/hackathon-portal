import { Button, Group, Loader, Modal, Select, Stack, TextInput } from "@mantine/core";
import { useForm } from "@mantine/form";

import { useGetAllGroups } from "@/pages/groups/query";
import { useCreateStudentMutation } from "@/pages/students/query";

type StudentCreateModalProps = {
  opened: boolean;
  onClose: () => void;
};

export function StudentCreateModal({ opened, onClose }: StudentCreateModalProps) {
  const { mutate: createStudent, isPending } = useCreateStudentMutation();
  const { data: groups = [] } = useGetAllGroups();

  const form = useForm({
    initialValues: {
      fullName: "",
      email: "",
      phoneNumber: "",
      status: "active",
      groupId: "",
    },
    validate: {
      fullName: value => (value.length < 2 ? "Name is too short" : null),
      email: value => (value.includes("@") && value.includes(".") ? null : "Invalid email"),
      phoneNumber: value => (value.length < 1 ? "Phone number is required" : null),
      groupId: value => (value.length < 1 ? "Group is required" : null),
    },
  });

  const handleClose = () => {
    form.reset();
    onClose();
  };

  const handleSubmit = (values: typeof form.values) => {
    createStudent(
      {
        fullName: values.fullName,
        email: values.email,
        phoneNumber: values.phoneNumber,
        status: values.status,
        groupId: values.groupId,
      },
      {
        onSuccess: () => {
          handleClose();
        },
      },
    );
  };

  const groupOptions = groups.map(group => ({
    value: group.id,
    label: group.name,
  }));

  return (
    <Modal
      opened={opened}
      onClose={handleClose}
      title="Create New Student"
      centered
      radius="md"
      overlayProps={{ backgroundOpacity: 0.5, blur: 3 }}
    >
      <form onSubmit={form.onSubmit(handleSubmit)}>
        <Stack gap="md">
          <TextInput
            label="Full Name"
            placeholder="e.g. John Doe"
            {...form.getInputProps("fullName")}
          />

          <TextInput
            label="Email"
            placeholder="e.g. john@example.com"
            {...form.getInputProps("email")}
          />

          <TextInput
            label="Phone Number"
            placeholder="e.g. +1234567890"
            {...form.getInputProps("phoneNumber")}
          />

          <TextInput
            label="Status"
            placeholder="e.g. active"
            {...form.getInputProps("status")}
          />

          <Select
            label="Assign Group"
            placeholder="Select a group"
            data={groupOptions}
            {...form.getInputProps("groupId")}
            searchable
          />

          <Group justify="flex-end" mt="xl">
            <Button
              variant="subtle"
              color="gray"
              onClick={handleClose}
              disabled={isPending}
            >
              Cancel
            </Button>
            <Button
              style={{ width: "130px" }}
              type="submit"
              color="indigo"
              disabled={isPending}
            >
              {isPending
                ? <Loader size="sm" color="gray.0" />
                : "Create Student"}
            </Button>
          </Group>
        </Stack>
      </form>
    </Modal>
  );
}
