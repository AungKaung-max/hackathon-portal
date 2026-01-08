import { Button, Card, Text } from "@mantine/core";
import { useNavigate } from "react-router-dom";

type GroupCardProps = {
  id: string;
  name: string;
  studentsCount: number;
};

export function GroupCard({ id, name, studentsCount }: GroupCardProps) {
  const navigate = useNavigate();
  return (
    <Card
      key={id}
      shadow="sm"
      padding="lg"
      radius="md"
      withBorder
      style={{ transition: "transform 150ms ease, box-shadow 150ms ease" }}
      className="hover-card"
    >
      <Text fw={600} size="lg" mb="sm" lineClamp={1}>
        {name}
      </Text>
      <Text size="sm" c="dimmed" mb="md" lineClamp={2}>
        Students Count:
        {" "}
        {studentsCount}
      </Text>
      <Button onClick={() => navigate(`/groups/${id}`)} fullWidth variant="light" color="blue" mt="auto" radius="md">
        Open Details
      </Button>
    </Card>
  );
}
