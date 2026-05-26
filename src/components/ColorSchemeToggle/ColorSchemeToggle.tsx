import { Button, Group, useMantineColorScheme } from "@mantine/core";

export function ColorSchemeToggle() {
  const { setColorScheme } = useMantineColorScheme();

  return (
    <Group>
      <Button color="violet" onClick={() => setColorScheme("light")}>
        Light
      </Button>
      <Button color="violet" onClick={() => setColorScheme("dark")}>
        Dark
      </Button>
      <Button color="violet" onClick={() => setColorScheme("auto")}>
        Auto
      </Button>
    </Group>
  );
}
