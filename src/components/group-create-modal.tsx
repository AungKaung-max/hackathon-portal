import { Button, Group, Loader, Modal, Stack, TextInput } from "@mantine/core";
import { useForm } from "@mantine/form";

import { useCreateGroupMutation } from "@/pages/groups/query";

type AddGroupModalProps = {
  opened: boolean;
  onClose: () => void;
};

export function GroupCreateModal({ opened, onClose }: AddGroupModalProps) {
  const { mutateAsync: createGroupMutation, isPending } = useCreateGroupMutation();

  // Logic lives inside the component now
  const form = useForm({
    initialValues: {
      name: "",
    },
    validate: {
      name: value => (value.length < 2 ? "Name is too short" : null),
    },
  });

  const handleClose = () => {
    form.reset();
    onClose();
  };

  const handleSubmit = async (values: typeof form.values) => {
    try {
      await createGroupMutation(values.name);
      await new Promise(resolve => setTimeout(resolve, 500));
      handleClose();
    }
    catch {
    }
  };

  return (
    <Modal
      opened={opened}
      onClose={handleClose}
      title="Create New Group"
      centered
      radius="md"
      overlayProps={{ backgroundOpacity: 0.5, blur: 3 }}
    >
      <form onSubmit={form.onSubmit(handleSubmit)}>
        <Stack gap="md">
          <TextInput
            label="Group Name"
            placeholder="e.g. Group A"
            {...form.getInputProps("name")}
          />

          <Group justify="flex-end" mt="xl">
            <Button variant="subtle" color="gray" onClick={handleClose}>
              Cancel
            </Button>
            <Button style={{ width: "130px" }} type="submit" color="indigo">
              {isPending
                ? <Loader size="sm" color="gray.0" />
                : "Create Group" }
            </Button>
          </Group>
        </Stack>
      </form>
    </Modal>
  );
}
