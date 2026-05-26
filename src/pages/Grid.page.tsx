import { GridExample } from "@/components/GridExample";
import { Container } from "@mantine/core";
import classes from "./Pages.module.css";

export function GridPage() {
  return (
    <Container className={classes.pageContent}>
      <GridExample />
    </Container>
  );
}
