import { Button, Group, Modal, Select, TextInput } from "@mantine/core";
import { DatePickerInput, TimePicker } from "@mantine/dates";
import { useForm } from "@mantine/form";
import { Users } from "lucide-react";

import { useCreateSessionMutation } from "@/pages/sessions/query";
import { getAllSessions } from "@/services/sessions";

function getDayOfWeek(dateString: string | null) {
  if (!dateString)
    return "";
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
}

function SessionCreateModal({
  opened,
  onClose,
}: {
  opened: boolean;
  onClose: () => void;
}) {
  const form = useForm({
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
      name: value =>
        value.length < 2 ? "Name must be at least 2 characters" : null,
      date: value => (!value ? "Date is required" : null),
    },
  });

  const { mutateAsync: createSession, isPending } = useCreateSessionMutation();
  const handleClose = () => {
    form.reset();
    onClose();
  };
  const dateProps = form.getInputProps("date");

  return (
    <Modal
      opened={opened}
      onClose={handleClose}
      title="Create New Session"
      centered
      overlayProps={{
        backgroundOpacity: 0.55,
        blur: 3,
      }}
    >
      {/* Modal content */}

      <form
        onSubmit={form.onSubmit(async (values) => {
          try {
            const payload = {
              category: values.category,
              date: values.date || "",
              deliveryType: values.deliveryType,
              endTime: values.endTime.concat(":00"),
              moduleLevel: values.moduleLevel,
              name: values.name,
              startTime: values.startTime.concat(":00"),
              team: values.team,
            };
            await createSession({
              ...payload,
            });
            handleClose();
            await getAllSessions();
          }
          catch (error) {
            console.error("Error creating session:", error);
          }
        })}
      >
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
              }
              else {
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
          >
          </TextInput>
        </Group>
        <TextInput
          mt="sm"
          label="Session Name"
          placeholder="Enter session title"
          key={form.key("name")}
          {...form.getInputProps("name")}
          required
        >
        </TextInput>

        <TextInput
          mt="sm"
          label="Category"
          placeholder="e.g., Introduction, Basic Concepts"
          key={form.key("category")}
          {...form.getInputProps("category")}
          required
        >
        </TextInput>

        <Group grow mt="sm">
          {/* for time and duration */}

          <TimePicker
            label="Enter start Time"
            key={form.key("startTime")}
            {...form.getInputProps("startTime")}
            required
          />
          <TimePicker
            label="Enter end Time"
            key={form.key("endTime")}
            {...form.getInputProps("endTime")}
            required
          />
        </Group>

        <Group grow mt="sm">
          <Select
            label="Delivery Type"
            placeholder="e.g., Live, Online"
            data={["Live", "Online"]}
            key={form.key("deliveryType")}
            {...form.getInputProps("deliveryType")}
            required
          >
          </Select>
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
            {...form.getInputProps("team")}
            required
          >
          </Select>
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
          required
        >
        </Select>

        <Group justify="flex-end" mt="md">
          <Button type="submit" loading={isPending}>
            Create Session
          </Button>
        </Group>
      </form>
    </Modal>
  );
}

export default SessionCreateModal;
