import { HomeContent } from "../components/Home/HomeTitle";
import { HeroSection } from "@/components/Home/HeroSection";
import { Center, Stack } from "@mantine/core";
import classes from "./Pages.module.css";

export function HomePage() {
  return (
    <Center className={classes.pageContent}>
      <Stack>
        <HomeContent />
        <HeroSection />
      </Stack>
    </Center>
  );
}
