import { extendTheme } from "@chakra-ui/react";

const colors = {
  primary: "#BBD861",
};

const fontWeights = {
  normal: 400,
  medium: 700,
  bold: 900,
};

const textStyles = {
  label: {
    fontSize: "md",
    fontWeight: "medium",
    color: "gray.400",
  },
  labelLight: {
    fontsize: "md",
    fontWeight: "regular",
    color: "gray.400",
  },
};

const theme = extendTheme({
  fontWeights,
  colors,
  textStyles,
});

export default theme;
