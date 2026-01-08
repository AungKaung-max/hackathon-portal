import { Box, Card, Group, SimpleGrid, Text, Title } from "@mantine/core";
import { CalendarCheck, GraduationCap, TrendingUp, Users } from "lucide-react";

const stats = [
  { label: "Total Students", value: "1,240", icon: GraduationCap, color: "indigo" },
  { label: "Active Groups", value: "48", icon: Users, color: "blue" },
  { label: "Sessions Today", value: "12", icon: CalendarCheck, color: "teal" },
  { label: "Avg. Attendance", value: "84%", icon: TrendingUp, color: "orange" },
];

function Home() {
  return (
    <Box>
      <Title order={2} mb="xl" fw={700} c="slate.9">Dashboard Overview</Title>

      <SimpleGrid cols={{ base: 1, sm: 2, lg: 4 }} mb="xl">
        {stats.map((stat, idx) => (
          // eslint-disable-next-line react/no-array-index-key
          <Card key={idx} withBorder padding="lg" radius="md" style={{ transition: "transform 0.2s ease" }}>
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
                <stat.icon size={22} color={`var(--mantine-color-${stat.color}-6)`} />
              </Box>
            </Group>
          </Card>
        ))}
      </SimpleGrid>

      {/* <SimpleGrid cols={{ base: 1, lg: 3 }} spacing="xl">

      </SimpleGrid> */}
    </Box>
  );
}

export default Home;
