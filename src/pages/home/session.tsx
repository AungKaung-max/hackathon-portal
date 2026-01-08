import {
  Title,
  Text,
  Group,
  Stack,
  Button,
  Card,
  Badge,
  SimpleGrid,
  Box,
  Flex,
  Modal,
  ActionIcon,
  Menu,
  TextInput,
  Select,
} from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";
import { DatePickerInput, TimePicker } from "@mantine/dates";
import { useForm } from "@mantine/form";
import { Envs } from "@/config/envs";
import {
  Plus,
  Calendar,
  Clock,
  Users,
  Video,
  BookOpen,
  PlayCircle,
  Tag,
  MoreVertical,
  Trash2,
  Edit,
} from "lucide-react";
import { useMemo } from "react";

const getDayOfWeek = (dateString: string | null) => {
  if (!dateString) return "";
  const date = new Date(dateString);
  const days = [
    "Sunday",
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
  ];
  return days[date.getDay()];
};

const scheduleData = [
  {
    day: "DAY1",
    date: "12-Jan-26",
    dayOfWeek: "Monday",
    sessions: [
      {
        id: "day1-session1",
        name: "Program Introduction, Making Group, Profile Set Up",
        category: "Introduction",
        time: "02:00 p.m. to 04:00 p.m. (MMT)",
        deliveryType: "Live",
        duration: "2 hr",
        team: "Mini Apps / HW",
        moduleLevel: "Introduction",
      },
    ],
  },
  {
    day: "DAY2",
    date: "13-Jan-26",
    dayOfWeek: "Tuesday",
    sessions: [
      {
        id: "day2-session1",
        name: "Introduction of Mini Apps",
        category: "Basic Concepts and Platform Introduction",
        time: "Convenient time",
        deliveryType: "Online",
        duration: "0.5 hr",
        team: "iLearning",
        moduleLevel: "Introduction",
      },
      {
        id: "day2-session2",
        name: "Mini App Management Console Introduction",
        category: "Basic Concepts and Platform Introduction",
        time: "Convenient time",
        deliveryType: "Online",
        duration: "1 hr",
        team: "iLearning",
        moduleLevel: "Introduction",
      },
    ],
  },
  {
    day: "DAY3",
    date: "14-Jan-26",
    dayOfWeek: "Wednesday",
    sessions: [
      {
        id: "day3-session1",
        name: "AppCube Platform Introduction",
        category: "Basic Concepts and Platform Introduction",
        time: "Convenient time",
        deliveryType: "Online",
        duration: "1.5 hr",
        team: "iLearning",
        moduleLevel: "Introduction",
      },
    ],
  },
  {
    day: "DAY4",
    date: "15-Jan-26",
    dayOfWeek: "Thursday",
    sessions: [
      {
        id: "day4-session1",
        name: "AppCube Backend Development: Object",
        category: "Basic Concepts and Platform Introduction",
        time: "02:00 p.m. to 03:30 p.m. (MMT)",
        deliveryType: "Live",
        duration: "1.5 hr",
        team: "HW",
        moduleLevel: "Introduction",
      },
    ],
  },
];


function Session() {
  console.log("App ID:", Envs.VITE_APP_ID);

  const [opened, { open, close }] = useDisclosure(false);
  const form = useForm(useMemo(() => ({
    mode: "uncontrolled",
    initialValues: {
      name: "",
      date: null,
      dayOfWeek: "",
      startTime: "",
      endTime: "",
      category: "",
      deliveryType: "",
      team: "",
      moduleLevel: "",
    },

    validate: {
      name: (value) =>
        value.length < 2 ? "Name must be at least 2 characters" : null,
    },
  }), []));

  const dateProps = form.getInputProps("date");

  const allSessions = scheduleData.flatMap((dayData) =>
    dayData.sessions.map((session) => ({
      ...session,
      day: dayData.day,
      date: dayData.date,
      dayOfWeek: dayData.dayOfWeek,
    }))
  );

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
          color="blue"
          onClick={open}
        >
          Add Session
        </Button>
      </Group>
      {/* Sessions Grid */}
      <SimpleGrid cols={{ base: 1, sm: 2, lg: 3 }} spacing="lg">
        {allSessions.map((session) => (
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
                  color="blue"
                  size="sm"
                  radius="sm"
                  variant="light"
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
                  color={session.deliveryType === "Live" ? "red" : "blue"}
                  variant={session.deliveryType === "Live" ? "filled" : "light"}
                  size="sm"
                  radius="sm"
                  leftSection={
                    session.deliveryType === "Live" ? (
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
              <Badge color="blue" variant="light" size="sm" radius="sm">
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
      {/* model over Layout for add session*/}

      <Modal
        opened={opened}
        onClose={close}
        title="Create New Session"
        overlayProps={{
          backgroundOpacity: 0.55,
          blur: 3,
        }}
      >
        {/* Modal content */}

        <form onSubmit={form.onSubmit((values) => console.log(values))}>
          <Group grow align="center">
            <DatePickerInput
              mt="sm"
              label="Date"
              placeholder="Pick date"
              {...dateProps}
              onChange={(value) => {
                dateProps.onChange(value);
                if (value) {
                  const dayOfWeek = getDayOfWeek(value);
                  form.setFieldValue("dayOfWeek", dayOfWeek);
                } else {
                  form.setFieldValue("dayOfWeek", "");
                }
              }}
              required
            />

            <TextInput
              mt="sm"
              label="Day of Week"
              placeholder="Select day"
              key={form.key("dayOfWeek")}
              {...form.getInputProps("dayOfWeek")}
              readOnly
            ></TextInput>
          </Group>
          <TextInput
            mt="sm"
            label="Session Name"
            placeholder="Enter session title"
            key={form.key("name")}
            {...form.getInputProps("name")}
          ></TextInput>

          <TextInput
            mt="sm"
            label="Category"
            placeholder="e.g., Introduction, Basic Concepts"
            key={form.key("category")}
            {...form.getInputProps("category")}
          ></TextInput>

          <Group grow>
            {/* for time and duration */}

            <TimePicker
              label="Enter start Time"
              key={form.key("startTime")}
              {...form.getInputProps("startTime")}
            />
            <TimePicker
              label="Enter end Time"
              key={form.key("endTime")}
              {...form.getInputProps("endTime")}
            />
          </Group>

          <Group grow mt="sm">
            <Select
              label="Delivery Type"
              placeholder="e.g., Live, Online"
              data={["Live", "Online"]}
              key={form.key("deliveryType")}  
              {...form.getInputProps("deliveryType")}
            ></Select>
            <Select
              label="Team"
              placeholder="e.g., iLearning, Mini Apps / HW"
              data={[
                "iLearning",
                "Mini Apps / HW",
                "HW",
                "Project Supervisor",
                "Participants",
              ]}
               leftSection={<Users size={16} />}
              key={form.key("team")}
              value={form.key("team")}
              {...form.getInputProps("team")}
            ></Select>
            {/* <TextInput
              label="Team"
              placeholder="e.g., iLearning, Mini Apps / HW"
              required
              leftSection={<Users size={16} />}
            /> */}
          </Group>

          <Select
            mt="sm"
            label="Module Level"
            placeholder="e.g., Introduction, Advanced"
            data={["Introduction", "Final Project", "Advanced", "Practical"]}
            key={form.key("moduleLevel")}
            {...form.getInputProps("moduleLevel")}
          ></Select>

          <Group justify="flex-end" mt="md">
            <Button type="submit">Submit</Button>
          </Group>
        </form>
      </Modal>
    </Stack>
  );
}

export default Session;
