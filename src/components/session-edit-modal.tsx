// components/session-edit-modal.tsx - Debug version
import { useEffect } from "react";
import { Button, Group, Modal, Select, TextInput, LoadingOverlay } from "@mantine/core";
import { DatePickerInput, TimePicker } from "@mantine/dates";
import { useForm } from "@mantine/form";
import { Users } from "lucide-react";
import { useUpdateSessionMutation } from "@/pages/sessions/query";

// Helper function to get day of week from date string
function getDayOfWeek(dateString: string | null) {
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
}

// Helper function to extract time from ISO string
function extractTimeFromISO(isoString: string) {
  if (!isoString) return "";
  try {
    const date = new Date(isoString);
    const hours = date.getHours().toString().padStart(2, '0');
    const minutes = date.getMinutes().toString().padStart(2, '0');
    return `${hours}:${minutes}`;
  } catch (error) {
    console.error("Error parsing ISO time:", isoString, error);
    return "";
  }
}

interface SessionEditModalProps {
  opened: boolean;
  onClose: () => void;
  session: any;
}

function SessionEditModal({ opened, onClose, session }: SessionEditModalProps) {
  const { mutateAsync: updateSession, isPending: isUpdating } = useUpdateSessionMutation();

  const form = useForm({
    mode: "uncontrolled",
    initialValues: {
      name: "",
      date: null as Date | null,
      dayOfWeek: "",
      startTime: "",
      endTime: "",
      category: "",
      deliveryType: "",
      team: "",
      moduleLevel: "",
    },
  });

  // Update form when session changes
  useEffect(() => {
    if (session) {
      const sessionDate = session.date ? new Date(session.date) : null;
      const dayOfWeek = session.date ? getDayOfWeek(session.date) : "";
      const startTime = session.startTime ? extractTimeFromISO(session.startTime) : "";
      const endTime = session.endTime ? extractTimeFromISO(session.endTime) : "";

      const formValues = {
        name: session.name || "",
        date: sessionDate,
        dayOfWeek: dayOfWeek,
        startTime: startTime,
        endTime: endTime,
        category: session.category || "",
        deliveryType: session.deliveryType || "",
        team: session.team || "",
        moduleLevel: session.moduleLevel || "",
      };

      form.setValues(formValues);
    } else {
      form.reset();
    }
  }, [session, form.setValues]);

  const handleClose = () => {
    form.reset();
    onClose();
  };

  return (
    <Modal
      opened={opened}
      onClose={handleClose}
      title="Edit Session"
      centered
      overlayProps={{
        backgroundOpacity: 0.55,
        blur: 3,
      }}
    >
      <LoadingOverlay visible={isUpdating} />

      <form
        onSubmit={form.onSubmit(async (values) => {
          try {
            if (!session) return;

            console.log("=== DEBUG: Form submission values ===");
            console.log(values);
            console.log("=== END DEBUG ===");

            const payload = {
              sessionId: session.id,
              data: {
                category: values.category,
                date: values.date ? values.date : "",
                deliveryType: values.deliveryType,
                endTime: values.endTime.concat(":00"),
                moduleLevel: values.moduleLevel,
                name: values.name,
                startTime: values.startTime.concat(":00"),
                team: values.team,
              }
            };

            await updateSession(payload);
            handleClose();
          } catch (error) {
            console.error("Error updating session:", error);
          }
        })}
      >
        <Group grow align="center">
          <DatePickerInput
            mt="sm"
            label="Date"
            placeholder="Pick date"
            {...form.getInputProps("date")}
            onChange={(value) => {
              form.getInputProps("date").onChange(value);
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
          />
        </Group>

        <TextInput
          mt="sm"
          label="Session Name"
          placeholder="Enter session title"
          key={form.key("name")}
          {...form.getInputProps("name")}
          required
        />

        <TextInput
          mt="sm"
          label="Category"
          placeholder="e.g., Introduction, Basic Concepts"
          key={form.key("category")}
          {...form.getInputProps("category")}
          required
        />

        <Group grow mt="sm">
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
            data={["live", "online"]} // Changed to lowercase to match data
            key={form.key("deliveryType")}
            {...form.getInputProps("deliveryType")}
            required
            searchable
          />
          <Select
            label="Team"
            placeholder="e.g., iLearning, Mini Apps / HW"
            data={[
              "iLearning",
              "MiniApp/HW", // Changed to match your data exactly
              "HW",
              "Project Supervisor",
              "Participants",
            ]}
            leftSection={<Users size={16} />}
            key={form.key("team")}
            {...form.getInputProps("team")}
            required
            searchable
          />
        </Group>

        <Select
          mt="sm"
          label="Module Level"
          placeholder="e.g., Introduction, Advanced"
          data={["Introduction", "Final Project", "Advanced", "Practical"]}
          key={form.key("moduleLevel")}
          {...form.getInputProps("moduleLevel")}
          required
          searchable
        />

        <Group justify="flex-end" mt="md">
          <Button
            variant="subtle"
            color="gray"
            onClick={handleClose}
            disabled={isUpdating}
          >
            Cancel
          </Button>
          <Button type="submit" loading={isUpdating}>
            {isUpdating ? "Updating..." : "Update Session"}
          </Button>
        </Group>
      </form>
    </Modal>
  );
}

export default SessionEditModal;