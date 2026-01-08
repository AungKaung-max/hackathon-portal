import { Box, Button, Card, Center, Loader, Group as MantineGroup, SimpleGrid, Stack, Text, Title } from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";
import { useNavigate } from "react-router-dom";

import { GroupCreateModal } from "@/components/group-create-modal";

import { useGetAllGroups } from "./query";

function Groups() {
  const navigate = useNavigate();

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
            <Card
              key={item.id}
              shadow="sm"
              padding="lg"
              radius="md"
              withBorder
              style={{ transition: "transform 150ms ease, box-shadow 150ms ease" }}
              // Subtle hover effect for better UX
              className="hover-card"
            >
              <Text
                fw={600}
                size="lg"
                mb="sm"
                lineClamp={1}
              >
                {item.name}
              </Text>

              <Text
                size="sm"
                c="dimmed"
                mb="md"
                lineClamp={2}
              >
                Students Count:
                {" "}
                {item.studentsCount}
              </Text>

              <Button
                onClick={() => navigate(`/groups/${item.id}`)}
                fullWidth
                variant="light"
                color="blue"
                mt="auto"
                radius="md"
              >
                Open Details
              </Button>
            </Card>
          ))}
        </SimpleGrid>
      )}
    </Box>
  );
}

export default Groups;
