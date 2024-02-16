import { Box, SimpleGrid } from "@chakra-ui/react";
import React, { useState } from "react";
import * as d3 from "d3";
import LinePlot from "../Component/LinePlot";
import BarChart from "../Component/BarPlot";


const Home = () => {
  const [data, setData] = useState(() => d3.ticks(-2, 2, 200).map(Math.sin));

  function onMouseMove(event) {
    const [x, y] = d3.pointer(event);
    setData(data.slice(-200).concat(Math.atan2(x, y)));
  }
  return (
    <SimpleGrid columns={[2, null, 3]} spacing="50px" >
      {/* <Box onMouseMove={onMouseMove} height="80px"><LinePlot data={data}/></Box> */}
      <Box ><BarChart/></Box>
      <Box ></Box>
      <Box ></Box>
    </SimpleGrid>
  );
};

export default Home;
