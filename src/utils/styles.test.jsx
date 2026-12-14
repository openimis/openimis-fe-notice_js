import React from "react";
import { describe, expect, it } from "vitest";
import { render } from "@testing-library/react";
import { createTheme, ThemeProvider } from "@mui/material/styles";
import { withStyles, withTheme } from "./styles";
import Shimmer from "../components/Shimmer";

const theme = createTheme({ palette: { primary: { main: "#123456" } } });

const renderWithTheme = (ui) => render(<ThemeProvider theme={theme}>{ui}</ThemeProvider>);

describe("withStyles", () => {
  it("turns the theme-based rules into class names the component applies", () => {
    const Styled = withStyles((t) => ({ root: { color: t.palette.primary.main } }))(({ classes }) => (
      <span data-testid="target" className={classes.root} />
    ));

    const { getByTestId } = renderWithTheme(<Styled />);

    const target = getByTestId("target");
    expect(target.className).toMatch(/root/);
    expect(getComputedStyle(target).color).toBe("rgb(18, 52, 86)");
  });

  it("keeps the classes a parent passes in", () => {
    const Styled = withStyles({ root: { display: "flex" } })(({ classes }) => (
      <span data-testid="target" className={classes.root} />
    ));

    const { getByTestId } = renderWithTheme(<Styled classes={{ root: "from-parent" }} />);

    expect(getByTestId("target")).toHaveClass("from-parent");
    expect(getComputedStyle(getByTestId("target")).display).toBe("flex");
  });

  it("forwards a ref to the wrapped class component", () => {
    class Inner extends React.Component {
      render() {
        return <span />;
      }
    }
    const Styled = withStyles({ root: {} })(Inner);
    const ref = React.createRef();

    renderWithTheme(<Styled ref={ref} />);

    expect(ref.current).toBeInstanceOf(Inner);
  });
});

describe("withTheme", () => {
  it("passes the MUI theme as a prop", () => {
    const Themed = withTheme(({ theme: t }) => <span data-testid="target">{t.palette.primary.main}</span>);

    const { getByTestId } = renderWithTheme(<Themed />);

    expect(getByTestId("target")).toHaveTextContent("#123456");
  });
});

describe("Shimmer", () => {
  it("animates its placeholders with the shimmer keyframes", () => {
    const { container } = renderWithTheme(<Shimmer />);

    const animated = Array.from(container.querySelectorAll("div")).map((el) => getComputedStyle(el).animation);
    expect(animated.some((value) => /animation-\w+ 1\.5s infinite linear/.test(value))).toBe(true);
  });
});
