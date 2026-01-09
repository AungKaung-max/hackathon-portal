import { Button, Group, Modal, Stack, TextInput } from '@mantine/core';
import { useForm } from "@mantine/form";

function InstructorCreateModal({opened, onClose}: {opened: boolean, onClose: () => void}) {

      const form = useForm({
    initialValues: {
      fullname: "",
      position: "",
      description: "",
      groupId: "",
    },
    validate: {
      fullname: value => (value.length < 2 ? "Name is too short" : null),
    },
  });

    const handleClose = () => {
    form.reset();
    onClose();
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
          <form onSubmit={form.onSubmit(()=>{})}>
            <Stack gap="md">
              <TextInput
                label="Full Name"
                placeholder="e.g. John Doe"
                {...form.getInputProps("fullname")}
              />
    
              <Group justify="flex-end" mt="xl">
                <Button variant="subtle" color="gray" onClick={handleClose}>
                  Cancel
                </Button>
                {/* <Button style={{ width: "130px" }} type="submit" color="indigo">
                  {isPending
                    ? <Loader size="sm" color="gray.0" />
                    : "Create Group" }
                </Button> */}
              </Group>
            </Stack>
          </form>
        </Modal>
  )
}

export default InstructorCreateModal