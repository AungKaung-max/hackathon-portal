import {
  Box,
  Card,
  Grid,
  Group,
  Paper,
  SimpleGrid,
  Stack,
  Text,
  Title,
  Badge,
  Button,
  Skeleton,
} from "@mantine/core";
import {
  CalendarCheck,
  Clock,
  GraduationCap,
  TrendingUp,
  Users,
} from "lucide-react";
import { useGetAllInformations } from "./query";

function Home() {
  const { data: dashboard, isLoading: isDashboardLoading } =
    useGetAllInformations();
 
  const sessionCount = dashboard?.sessions?.length || 0;
  const studentCount = dashboard?.students?.length || 0;
  const groupCount = dashboard?.groups?.length || 0;
  const averageAttendance = dashboard?.averageAttendance || 0;

  const stats = [
    {
      label: "Total Students",
      value: studentCount,
      icon: GraduationCap,
      color: "indigo",
    },
    { label: "Active Groups", value: groupCount, icon: Users, color: "blue" },
    {
      label: "Sessions Today",
      value: sessionCount,
      icon: CalendarCheck,
      color: "teal",
    },
    {
      label: "Avg. Attendance",
      value: `${averageAttendance}%`,
      icon: TrendingUp,
      color: "orange",
    },
  ];

  return (
    <Stack gap="xl">
      <div>
        <Title order={2} mb={4}>
          Dashboard Overview
        </Title>
        <Text c="dimmed" size="sm">
          Welcome back, Newbee. Here is what's happening today.
        </Text>
      </div>

      <SimpleGrid cols={{ base: 1, sm: 2, lg: 4 }} mb="xl">
        {isDashboardLoading
          ? // Show skeleton cards while loading
            Array.from({ length: 4 }).map((_, idx) => (
              <Card key={idx} withBorder padding="lg" radius="md">
                <Group justify="space-between">
                  <div style={{ flex: 1 }}>
                    <Skeleton width="80px" height="16px" mb={8} />
                    <Skeleton width="60px" height="32px" />
                  </div>
                  <Skeleton circle width={38} height={38} />
                </Group>
              </Card>
            ))
          : // Show actual stat cards when loaded
            stats.map((stat, idx) => (
              <Card
                key={idx}
                withBorder
                padding="lg"
                radius="md"
                style={{ transition: "transform 0.2s ease" }}
              >
                <Group justify="space-between">
                  <div>
                    <Text size="xs" c="dimmed" fw={700} tt="uppercase">
                      {stat.label}
                    </Text>
                    <Text fw={700} size="xl">
                      {stat.value}
                    </Text>
                  </div>
                  <Box
                    p={8}
                    bg={`${stat.color}.0`}
                    style={{ borderRadius: 8, display: "flex" }}
                  >
                    <stat.icon
                      size={22}
                      color={`var(--mantine-color-${stat.color}-6)`}
                    />
                  </Box>
                </Group>
              </Card>
            ))}
      </SimpleGrid>

      <SimpleGrid cols={{ base: 1, sm: 2, lg: 1 }} mb="xl">
        <Paper p="xl" withBorder radius="md">
          <Group justify="space-between" mb="lg">
            <Title order={4}>Upcoming Sessions</Title>
            <Button variant="light" size="xs">
              View All
            </Button>
          </Group>

          <Stack gap="md">
            <Paper withBorder p="md" radius="md">
              <Group justify="space-between" align="center">
                <Group gap="md">
                  <Stack gap={0} align="center">
                    <Text fw={700} size="lg" c="indigo">
                      15
                    </Text>
                    <Text size="xs" c="dimmed">
                      Jan
                    </Text>
                  </Stack>
                  <Stack gap={0}>
                    <Text fw={600}>Introduction to React</Text>
                    <Text size="xs" c="dimmed">
                      Group A
                    </Text>
                  </Stack>
                </Group>
                <Group gap="xs">
                  <Clock size={14} />
                  <Text size="sm">10:00 AM - 11:30 AM</Text>
                  <Badge color="blue" variant="light">
                    Upcoming
                  </Badge>
                </Group>
              </Group>
            </Paper>

            <Paper withBorder p="md" radius="md">
              <Group justify="space-between" align="center">
                <Group gap="md">
                  <Stack gap={0} align="center">
                    <Text fw={700} size="lg" c="indigo">
                      16
                    </Text>
                    <Text size="xs" c="dimmed">
                      Jan
                    </Text>
                  </Stack>
                  <Stack gap={0}>
                    <Text fw={600}>Advanced JavaScript Concepts</Text>
                    <Text size="xs" c="dimmed">
                      Group B
                    </Text>
                  </Stack>
                </Group>
                <Group gap="xs">
                  <Clock size={14} />
                  <Text size="sm">2:00 PM - 3:30 PM</Text>
                  <Badge color="blue" variant="light">
                    Upcoming
                  </Badge>
                </Group>
              </Group>
            </Paper>

          </Stack>
        </Paper>
      </SimpleGrid>
    </Stack>
  );
}

export default Home;
