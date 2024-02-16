import React, { useRef, useEffect } from "react";
import * as d3 from "d3";
import { Text, Box, Container,RadioGroup,Stack,Radio } from "@chakra-ui/react";

const BarChart = () => {
  return (
    <div>
      <Container>
        <Box w="100%" h="80px" bg="tomato" display="flex" justify-content="space-between">
          <Text>Total cash flow</Text>
          <RadioGroup defaultValue="2">
            <Stack spacing={5} direction="row">
              <Radio colorScheme="green" value="1">
                in
              </Radio>
              <Radio colorScheme="green" value="2">
                out
              </Radio>
            </Stack>
          </RadioGroup>
        </Box>
        <Box></Box>
      </Container>
    </div>
  );
};

export default BarChart;
