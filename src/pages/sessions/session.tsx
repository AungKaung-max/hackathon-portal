import {
  ActionIcon,
  Badge,
  Box,
  Button,
  Card,
  Center,
  Flex,
  Group,
  Loader,
  Menu,
  SimpleGrid,
  Stack,
  Text,
  Title
} from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";

import SessionCreateModal from "@/components/session-create-modal";
import {
  BookOpen,
  Calendar,
  Clock,
  Edit,
  MoreVertical,
  PlayCircle,
  Plus,
  Tag,
  Trash2,
  Users,
  Video,
} from "lucide-react";
import { useGetAllSessions } from "./query";

function Session() {

  const [opened, { open, close }] = useDisclosure(false);
  const { data, isPending } = useGetAllSessions();
  let allSessions: any = [];
  if (data) {
    allSessions = data.flatMap((dayData) =>
      dayData.sessions.map((session) => ({
        ...session,
        day: dayData.day,
        date: dayData.date,
        // dayOfWeek: dayData.dayOfWeek,
      }))
    );
  }


  return (
    <Stack gap="xl">
      {/* Header */}
      <Group justify="space-between" align="flex-start">
        <div>
          <Title order={2} fw={700} c="slate.9">
            Sessions
          </Title>
          <Text c="dimmed" size="sm">
            Manage and schedule student learning sessions
          </Text>
        </div>
        <Button
          leftSection={<Plus size={18} />}
          variant="filled"
          onClick={open}
        >
          Add Session
        </Button>
      </Group>
      {/* Sessions Grid */}
      {/* loading */}
      {isPending && (
        <Center style={{ flex: 1, minHeight: "60vh" }}>
          <Stack align="center" gap="sm">
            <Loader color="indigo" size="md" />
          </Stack>
        </Center>
      )}

      {!isPending && data && (
        <SimpleGrid cols={{ base: 1, sm: 2, lg: 3 }} spacing="lg">
          {allSessions.map((session: any) => (
            <Card
              key={session.id}
              padding="lg"
              radius="md"
              withBorder
              shadow="sm"
              style={{
                height: "100%",
                display: "flex",
                flexDirection: "column",
              }}
            >
              {/* Top Section: Day, Date & Delivery Type */}
              <Flex justify="space-between" align="flex-start" mb="md">
                <Stack gap={4}>
                  <Badge
                    size="sm"
                    radius="sm"
                    mb="md"
                  >
                    {session.day}
                  </Badge>
                  <Group gap="xs" align="center">
                    <Calendar
                      size={14}
                      style={{ color: "var(--mantine-color-gray-6)" }}
                    />
                    <Text size="sm" c="dimmed">
                      {session.date} • {session.dayOfWeek}
                    </Text>
                  </Group>
                </Stack>

                <Flex gap="xs">
                  <Badge
                    color={session.deliveryType === "live" ? "red" : "blue"}
                    variant={session.deliveryType === "live" ? "light" : "light"}
                    size="sm"
                    radius="sm"
                    leftSection={
                      session.deliveryType === "live" ? (
                        <PlayCircle size={12} style={{ marginRight: 4 }} />
                      ) : (
                        <Video size={12} style={{ marginRight: 4 }} />
                      )
                    }
                  >
                    {session.deliveryType}
                  </Badge>

                  <Menu shadow="md" width={150}>
                    <Menu.Target>
                      <ActionIcon variant="subtle" color="gray" size="sm">
                        <MoreVertical size={16} />
                      </ActionIcon>
                    </Menu.Target>
                    <Menu.Dropdown>
                      <Menu.Item
                        leftSection={<Edit size={14} />}
                        onClick={() => console.log("Edit", session.id)}
                      >
                        Edit
                      </Menu.Item>
                      <Menu.Divider />
                      <Menu.Item
                        leftSection={<Trash2 size={14} />}
                        color="red"
                        onClick={() => console.log("delete", session.id)}
                      >
                        Delete
                      </Menu.Item>
                    </Menu.Dropdown>
                  </Menu>
                </Flex>
              </Flex>

              {/* Title */}
              <Text
                fw={600}
                size="md"
                mb="md"
                c="slate.9"
                style={{
                  lineHeight: 1.3,
                  minHeight: "2.6em",
                }}
              >
                {session.name}
              </Text>

              {/* Category Badge */}
              <Group mb="md" gap="xs">
                <Tag size={14} style={{ color: "var(--mantine-color-blue-5)" }} />
                <Badge variant="light" size="sm" radius="sm">
                  {session.category}
                </Badge>
              </Group>

              {/* Details Grid */}
              <Stack gap="xs" style={{ flex: 1 }}>
                <Group gap="xs" wrap="nowrap" align="flex-start">
                  <Clock
                    size={16}
                    style={{
                      color: "var(--mantine-color-blue-5)",
                      flexShrink: 0,
                      marginTop: 2,
                    }}
                  />
                  <Box style={{ flex: 1 }}>
                    <Text size="xs" c="dimmed" mb={2}>
                      Time
                    </Text>
                    <Text size="sm" c="dark.7" fw={500}>
                      {session.time}
                    </Text>
                  </Box>
                </Group>

                <Group gap="xs" wrap="nowrap" align="flex-start">
                  <Users
                    size={16}
                    style={{
                      color: "var(--mantine-color-blue-5)",
                      flexShrink: 0,
                      marginTop: 2,
                    }}
                  />
                  <Box style={{ flex: 1 }}>
                    <Text size="xs" c="dimmed" mb={2}>
                      Team
                    </Text>
                    <Text size="sm" c="dark.7" fw={500}>
                      {session.team}
                    </Text>
                  </Box>
                </Group>

                <Group gap="xs" wrap="nowrap" align="flex-start">
                  <BookOpen
                    size={16}
                    style={{
                      color: "var(--mantine-color-blue-5)",
                      flexShrink: 0,
                      marginTop: 2,
                    }}
                  />
                  <Box style={{ flex: 1 }}>
                    <Text size="xs" c="dimmed" mb={2}>
                      Duration
                    </Text>
                    <Text size="sm" c="dark.7" fw={500}>
                      {session.duration}
                    </Text>
                  </Box>
                </Group>
              </Stack>
            </Card>
          ))}
        </SimpleGrid>

      )}

      {/* model over Layout for add session*/}

      <SessionCreateModal opened={opened} onClose={close} />
    </Stack>
  );
}

export default Session;
