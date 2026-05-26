import { Container } from "@mantine/core";
import { Carousel } from "@/components/Carousel/Carousel";
import classes from "./Pages.module.css";

export function CarouselPage() {
  return (
    <Container className={classes.pageContent}>
      <Carousel />
    </Container>
  );
}
