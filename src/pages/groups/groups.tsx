import { Box, Button, Center, Loader, Group as MantineGroup, SimpleGrid, Stack, Title } from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";

import { GroupCard } from "@/components/group-card";
import { GroupCreateModal } from "@/components/group-create-modal";

import { useGetAllGroups } from "./query";

function Groups() {
  const [opened, { open, close }] = useDisclosure(false);
  const { data, isPending } = useGetAllGroups();

  return (
    <Box>
      <GroupCreateModal onClose={close} opened={opened} />

      <MantineGroup justify="space-between" align="center" mb="lg">
        <Title order={2} fw={700} c="slate.9">
          Groups
        </Title>

        <Button variant="filled" onClick={open}>
          + Add Group
        </Button>
      </MantineGroup>

      {/* <StudentGroups /> */}

      {isPending && (
        <Center style={{ flex: 1, minHeight: "60vh" }}>
          <Stack align="center" gap="sm">
            <Loader color="indigo" size="xl" />
          </Stack>
        </Center>
      )}

      {/* Grid Layout */}
      {!isPending && data && (
        <SimpleGrid
          spacing="lg"
          cols={{ base: 1, sm: 2, md: 3, lg: 4, xl: 5 }}
        >
          {data.map(item => (
            <GroupCard key={item.id} id={item.id} name={item.name} studentsCount={item.studentsCount} />
          ))}
        </SimpleGrid>
      )}
    </Box>
  );
}

export default Groups;
