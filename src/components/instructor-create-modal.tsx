import { Button, Group, Loader, Modal, Select, Stack, TextInput } from "@mantine/core";
import { useForm } from "@mantine/form";

import { useGetAllGroups } from "@/pages/groups/query";
import { useCreateInstructorMutation } from "@/pages/instructors/query";

type InstructorCreateModalProps = {
  opened: boolean;
  onClose: () => void;
};

export function InstructorCreateModal({ opened, onClose }: InstructorCreateModalProps) {
  const { mutate: createInstructor, isPending } = useCreateInstructorMutation();
  const { data: groups = [] } = useGetAllGroups();

  const form = useForm({
    initialValues: {
      fullName: "",
      position: "",
      description: "",
      phoneNumber: "",
      groupId: "",
      email:""
    },
    validate: {
      fullName: value => (value.length < 2 ? "Name is too short" : null),
      position: value => (value.length < 1 ? "Position is required" : null),
      description: value => (value.length < 1 ? "Description is required" : null),
      phoneNumber: value => (value.length < 1 ? "Phone number is required" : null),
      groupId: value => (value.length < 1 ? "Group is required" : null),
      email: value => (value.length < 1 ? "Email is required" : null),
    },
  });

  const handleClose = () => {
    form.reset();
    onClose();
  };

  const handleSubmit = (values: typeof form.values) => {
    createInstructor(
      {
        fullName: values.fullName,
        position: values.position,
        description: values.description,
        phoneNumber: values.phoneNumber,
        groupId: values.groupId,
        email: values.email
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
      title="Create New Instructor"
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
            label="Position"
            placeholder="e.g. Senior Developer"
            {...form.getInputProps("position")}
          />

          <TextInput
            label="Description"
            placeholder="e.g. Experienced in web development"
            {...form.getInputProps("description")}
          />

          

          <TextInput
            label="Phone Number"
            placeholder="e.g. +1234567890"
            {...form.getInputProps("phoneNumber")}
          />

          <TextInput
            label="Email"
            placeholder="email.com"
            {...form.getInputProps("email")}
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
              style={{ width: "140px" }}
              type="submit"
              color="indigo"
              disabled={isPending}
            >
              {isPending
                ? <Loader size="sm" color="gray.0" />
                : "Create Instructor"}
            </Button>
          </Group>
        </Stack>
      </form>
    </Modal>
  );
}
